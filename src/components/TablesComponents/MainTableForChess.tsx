import {Column, Row, useTable} from "react-table";
import "../../style/tableStyles/schedule.scss";
import React, {useEffect, useRef, useState} from "react";
import {CarType} from "../microservises/CarType.ts";
import {getAllCars} from "../microservises/GetCarList.tsx";
import CarSelect from "../UI/CarSelect.tsx";
import saveData from "../ChessComponents/chessFunctions/UpdateData.tsx";
import {DownTableDataProps, WorkSchedule} from "../ChessComponents/chessData.ts";
import {useQueryClient} from "react-query";
import {message} from "antd";


interface MainTableForChessType<T extends object> {
    data: T[];
    columns: Column<T>[];
    handleRefetch: () => Promise<void>;
    token: string | null;
    formattedDate: string;
    secondTableData: DownTableDataProps[];
}

interface RowData {
    work_date: string | null;
    hour: string | null;
    [key: string]: string | number | null;
}

// ─── Вспомогательные функции ─────────────────────────────────────────────────

const hourToField = (hour: string): keyof WorkSchedule | null => {
    const map: Record<string, keyof WorkSchedule> = {
        '10:00': 'work_hour_1',
        '11:00': 'work_hour_2',
        '12:00': 'work_hour_3',
        '13:00': 'work_hour_4',
        '15:00': 'work_hour_5',
        '16:00': 'work_hour_6',
        '17:00': 'work_hour_7',
        '18:00': 'work_hour_8',
    };
    return map[hour] ?? null;
};

/**
 * Применяет оптимистичное обновление к кэшу secondTableData.
 * Для каждой ячейки из выделения ставит carValue в нужный work_hour_N.
 * Если записи для сотрудника ещё нет — создаёт её.
 */
const applyOptimisticScheduleUpdate = (
    old: DownTableDataProps[],
    editDatesLocal: { work_date: string | null; work_hour: string | null; id: string | number | null }[],
    editCellsLocal: { rowId: string | null; columnId: string | null }[],
    carValue: string,
): DownTableDataProps[] => {
    // Строим map изменений: { [work_date]: { [employee_id]: { [hour_field]: carValue } } }
    const changes: Record<string, Record<number, Record<string, string>>> = {};

    editDatesLocal.forEach((ed, i) => {
        if (!ed.work_date || !ed.work_hour) return;
        const field = hourToField(ed.work_hour);
        if (!field) return;
        const empId = Number(editCellsLocal[i]?.columnId?.split("_")[0]);
        if (isNaN(empId)) return;
        if (!changes[ed.work_date]) changes[ed.work_date] = {};
        if (!changes[ed.work_date][empId]) changes[ed.work_date][empId] = {};
        changes[ed.work_date][empId][field as string] = carValue;
    });

    return old.map(dateEntry => {
        const dateChanges = changes[dateEntry.date];
        if (!dateChanges) return dateEntry;

        // Обновляем существующие записи расписания
        let updatedSchedule: WorkSchedule[] = dateEntry.schedule.map(ws => {
            const empChanges = dateChanges[ws.employee_id];
            if (!empChanges) return ws;
            return { ...ws, ...empChanges };
        });

        // Добавляем записи для сотрудников, которых ещё нет в расписании
        Object.entries(dateChanges).forEach(([empIdStr, empChanges]) => {
            const empId = Number(empIdStr);
            if (!updatedSchedule.some(ws => ws.employee_id === empId)) {
                const newEntry = {
                    id: -Date.now(),
                    work_date: dateEntry.date,
                    employee_id: empId,
                    work_hour_1: '',
                    work_hour_2: '',
                    work_hour_3: '',
                    work_hour_4: '',
                    work_hour_5: '',
                    work_hour_6: '',
                    work_hour_7: '',
                    work_hour_8: '',
                    ...empChanges,
                } as WorkSchedule;
                updatedSchedule = [...updatedSchedule, newEntry];
            }
        });

        return { ...dateEntry, schedule: updatedSchedule };
    });
};

// ─── Компонент ───────────────────────────────────────────────────────────────

const MainTableForChess = <T extends object>({data, columns, handleRefetch, token, formattedDate, secondTableData}: MainTableForChessType<T>) => {
    const [isChangedElement, setIsChangedElement] = useState(false);
    const [cars, setCars] = useState<CarType[]>([]);
    const lastRowRef = useRef<HTMLTableRowElement>(null);
    const tableRef = useRef<HTMLTableElement>(null);
    const [editCells, setEditCells] = useState<{ rowId: string | null; columnId: string | null }[]>([]);
    const [editDates, setEditDates] = useState<{ work_date: string | null; work_hour: string | null; id: string | number | null }[]>([]);
    const [updatedDates, setUpdatedDates] = useState<WorkSchedule[]>([]);
    const [selectedId, setSelectedId] = useState<number | null>(null);

    // Ключ ячейки: "${work_date}_${work_hour}_${employee_id}"
    const [pendingCells, setPendingCells] = useState<Set<string>>(new Set());
    const [errorCells, setErrorCells] = useState<Set<string>>(new Set());

    const queryClient = useQueryClient();

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const carsData = await getAllCars(token);
                setCars(carsData);
            } catch (error) {
                console.error('Не удалось получить данные о машинах:', error);
            }
        };
        void fetchCars();
    }, [token]);

    const handleCarSelectChange = (carId: number) => {
        setSelectedId(carId);
        setIsChangedElement(true);
    };

    useEffect(() => {
        if (isChangedElement && selectedId !== null && selectedId !== 0) {
            void handleBlur();
            setEditCells([]);
            setEditDates([]);
            setUpdatedDates([]);
        }
    }, [selectedId, isChangedElement]);

    const handleBlur = async () => {
        if (!selectedId || selectedId === 0) return;

        // Снимок кэша до изменения — для отката при ошибке
        const snapshot = queryClient.getQueryData<DownTableDataProps[]>('secondTableData');

        // Ключи ячеек для отслеживания pending/error
        const cellKeys = editDates
            .map((ed, i) => {
                if (!ed.work_date || !ed.work_hour) return null;
                const empId = Number(editCells[i]?.columnId?.split("_")[0]);
                if (isNaN(empId)) return null;
                return `${ed.work_date}_${ed.work_hour}_${empId}`;
            })
            .filter((k): k is string => k !== null);

        // 1. Оптимистичное обновление кэша — значение сразу появляется в таблице
        const carName = cars.find(c => c.id === selectedId)?.name ?? '';
        const carValue = `${selectedId} ${carName}`;
        queryClient.setQueryData<DownTableDataProps[]>('secondTableData', (old) =>
            old ? applyOptimisticScheduleUpdate(old, editDates, editCells, carValue) : []
        );

        // 2. Помечаем ячейки как "сохраняется"
        setPendingCells(prev => new Set([...prev, ...cellKeys]));

        // 3. Отправляем на сервер
        const result = await saveData(editCells, editDates, updatedDates, token, selectedId);

        // 4. Снимаем pending в любом случае
        setPendingCells(prev => {
            const next = new Set(prev);
            cellKeys.forEach(k => next.delete(k));
            return next;
        });

        if (result === 'success') {
            // Синхронизируем с сервером (получаем реальные id и данные)
            await handleRefetch();
        } else {
            // Откатываем кэш к состоянию до оптимистичного обновления
            queryClient.setQueryData('secondTableData', snapshot);
            // Помечаем ячейки как ошибочные
            setErrorCells(prev => new Set([...prev, ...cellKeys]));
            message.error(
                'Не удалось сохранить расписание. Ячейки отмечены красным — выделите их снова для повторной попытки.',
                6
            );
        }

        setIsChangedElement(false);
    };

    const handleMouseDown = (event: MouseEvent, row: Row<RowData>) => {
        const target = event.target as HTMLElement;
        const rowId = target.getAttribute('data-row-id');
        const columnId = target.getAttribute('data-column-id');
        const work_date = row.original.work_date;
        const work_hour = row.original.hour;
        const id = row.original[columnId?.split("_")[0] as keyof RowData];

        // Убираем error-статус с ячейки при повторном выборе (retry)
        if (work_date && work_hour && columnId) {
            const empId = columnId.split("_")[0];
            const cellKey = `${work_date}_${work_hour}_${empId}`;
            setErrorCells(prev => {
                const next = new Set(prev);
                next.delete(cellKey);
                return next;
            });
        }

        if (!editCells.some(cell => cell.rowId === rowId && cell.columnId === columnId)) {
            if (rowId && columnId) {
                setEditCells([{ rowId, columnId }]);
                setEditDates([{ work_date, work_hour, id }]);
                if (work_date) {
                    const update = getWorkScheduleByDateAndEmployee(work_date, Number(columnId.split("_")[0]));
                    if (update)
                        setUpdatedDates([update]);
                }
            }
        } else {
            setEditCells([]);
            setEditDates([]);
            setUpdatedDates([]);
        }
    };

    const handleMouseMove = (event: MouseEvent, row: Row<RowData>) => {
        event.preventDefault();
        if (event.buttons === 1) {
            const target = event.target as HTMLElement;
            const rowId = target.getAttribute('data-row-id');
            const columnId = target.getAttribute('data-column-id');
            const id = row.original[columnId?.split("_")[0] as keyof RowData];
            const work_date = row.original.work_date;
            const work_hour = row.original.hour;
            if (rowId && columnId) {
                setEditCells(prevCells => {
                    const newCells = [...prevCells];
                    if (!newCells.some(cell => cell.rowId === rowId && cell.columnId === columnId) &&
                        !newCells.some(cell => cell.columnId !== columnId)) {
                        newCells.push({ rowId, columnId });
                    }
                    return newCells;
                });
                setEditDates(prevState => {
                    const newDates = [...prevState];
                    if (!newDates.some(date => date.work_date === work_date && date.work_hour === work_hour)) {
                        newDates.push({ work_date, work_hour, id });
                    }
                    return newDates;
                });
                setUpdatedDates(prevState => {
                    const workSchedules = [...prevState];
                    if (work_date) {
                        const update = getWorkScheduleByDateAndEmployee(work_date, Number(columnId.split("_")[0]));
                        if (!workSchedules.some(schedule => schedule.id === update?.id)) {
                            if (update) {
                                workSchedules.push(update);
                            }
                        }
                    }
                    return workSchedules;
                });

                // Убираем error-статус при drag-выделении
                if (work_date && work_hour) {
                    const empId = columnId.split("_")[0];
                    const cellKey = `${work_date}_${work_hour}_${empId}`;
                    setErrorCells(prev => {
                        const next = new Set(prev);
                        next.delete(cellKey);
                        return next;
                    });
                }
            }
        }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Enter') {
            void handleBlur();
            setEditCells([]);
            setEditDates([]);
            setUpdatedDates([]);
        }
    };

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    });

    useEffect(() => {
        if (lastRowRef.current) {
            setTimeout(() => {
                lastRowRef.current?.scrollIntoView({
                    block: 'center',
                    inline: 'nearest',
                    behavior: 'instant',
                });
            }, 0);
        }
    }, [formattedDate]);

    function getWorkScheduleByDateAndEmployee(date: string, employee_id: number): WorkSchedule | undefined {
        const dateData = secondTableData.find(item => item.date === date);
        if (!dateData) return undefined;
        const workSchedule = dateData.schedule.find(schedule => schedule.employee_id == employee_id);
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        if (workSchedule?.id !== null) {
            return workSchedule;
        }
        return undefined;
    }

    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        rows,
        prepareRow
    } = useTable({ data, columns });

    function removeFirstWord(str: string | null) {
        const words = str?.split(' ');
        if (words) {
            if (words.length > 1) {
                return words.slice(1).join(' ');
            } else {
                return '';
            }
        }
    }

    return (
        <div className={`schedule__main-table`}>
            <div className={`table-container`}>
                <table ref={tableRef} className={`schedule__main-table__table`} {...getTableProps()}>
                    <colgroup>
                        {headerGroups[0]?.headers.map((column) => {
                            let width: string | undefined;
                            if (column.id === 'work_date') width = '90px';
                            else if (column.id === 'hour') width = '60px';
                            else if (column.id.startsWith('__spacer')) width = '75px';
                            else width = '4.6875vw';
                            return <col key={column.id} style={width ? { width } : undefined} />;
                        })}
                    </colgroup>
                    <thead className={`schedule__main-table__thead`}>
                        {headerGroups.map((headerGroup) => {
                            const { key, ...restHeaderGroupProps } = headerGroup.getHeaderGroupProps();
                            return (
                                <tr className={`schedule__main-table__columns`} key={key} {...restHeaderGroupProps}>
                                    {headerGroup.headers.map((column) => {
                                        const { key, ...restColumn } = column.getHeaderProps();
                                        return (
                                            <th className={`schedule__main-table__column-name ${
                                                column.id !== "work_date" && column.id !== "hour"
                                                    ? "schedule__main-table__column-name--employee"
                                                    : ""
                                            }`}
                                                key={key} {...restColumn}>
                                                {column.render("Header") !== null && column.render("Header") !== undefined && (
                                                    column.render("Header")
                                                )}
                                            </th>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </thead>
                    <tbody className={`schedule__main-table__tbody`} {...getTableBodyProps()}>
                        {rows.map((row) => {
                            prepareRow(row);
                            const { key, ...restRowProps } = row.getRowProps();
                            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                            // @ts-expect-error
                            const isLastRow = (row.original.work_date == formattedDate?.substring(0, 10)) && row.original.hour === "10:00";
                            return (
                                <tr
                                    className={`schedule__main-table__values`}
                                    key={key}
                                    ref={isLastRow ? lastRowRef : null}
                                    {...restRowProps}
                                >
                                    {row.cells.map((cell) => {
                                        const { key, ...restCellProps } = cell.getCellProps();
                                        const isSpacer = cell.column.id.startsWith('__spacer');
                                        const isEditMode = !isSpacer && !(["work_date", "hour"].includes(cell.column.id)) &&
                                            editCells.some(someCell => someCell.rowId === row.id && someCell.columnId === cell.column.id);

                                        // Определяем статус ячейки
                                        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                        // @ts-expect-error
                                        const work_date = row.original.work_date as string | null;
                                        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                        // @ts-expect-error
                                        const work_hour = row.original.hour as string | null;
                                        const empId = cell.column.id.split("_")[0];
                                        const cellKey = `${work_date}_${work_hour}_${empId}`;
                                        const isEmployeeCol = !isSpacer && !["work_date", "hour"].includes(cell.column.id);
                                        const isPendingCell = isEmployeeCol && pendingCells.has(cellKey);
                                        const isErrorCell = isEmployeeCol && errorCells.has(cellKey);

                                        return (
                                            <td
                                                data-row-id={row.id}
                                                data-column-id={cell.column.id}
                                                className={`schedule__main-table__value
                                                    ${isEditMode ? "schedule__main-table__value__select" : ""}
                                                    ${isSpacer ? "schedule__main-table__value--spacer" : ""}
                                                    ${isPendingCell ? "schedule__main-table__value--pending" : ""}
                                                    ${isErrorCell ? "schedule__main-table__value--error" : ""}
                                                `}
                                                key={key}
                                                onMouseDown={isSpacer ? undefined :
                                                    (event: React.MouseEvent<HTMLTableDataCellElement>) => {
                                                        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                                        // @ts-expect-error
                                                        handleMouseDown(event.nativeEvent, row);
                                                    }
                                                }
                                                onMouseMove={isSpacer ? undefined :
                                                    (event: React.MouseEvent<HTMLTableDataCellElement>) => {
                                                        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                                        // @ts-expect-error
                                                        handleMouseMove(event.nativeEvent, row);
                                                    }}
                                                onMouseEnter={isSpacer ? undefined :
                                                    (event: React.MouseEvent<HTMLTableDataCellElement>) => {
                                                        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                                        // @ts-expect-error
                                                        handleMouseMove(event.nativeEvent, row);
                                                    }}
                                                {...restCellProps}
                                            >
                                                {!isEditMode && (
                                                    (cell.value !== undefined) &&
                                                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                                    // @ts-expect-error
                                                    ((cell.column.id === "work_date" && row.original.hour === "10:00") || cell.column.id === "hour")
                                                        ? cell.render("Cell")
                                                        : removeFirstWord(cell.value as string)
                                                )}

                                                {isEditMode &&
                                                    <CarSelect
                                                        token={token}
                                                        handleCarSelectChange={handleCarSelectChange}
                                                        // eslint-disable-next-line @typescript-eslint/no-unsafe-call
                                                        initialCarId={Number((cell.value ?? "").split(" ")[0])}
                                                        options={cars.map(car => ({
                                                            value: car.id,
                                                            label: car.name
                                                        }))}
                                                        text={"Выберите машину"}
                                                        onClick={(event) => {
                                                            event.stopPropagation();
                                                        }}
                                                    />
                                                }
                                            </td>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MainTableForChess;
