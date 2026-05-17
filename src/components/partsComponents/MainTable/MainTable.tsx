import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Column, useTable, Row } from "react-table";
import "../../../style/partsStyles/main__table.scss";
import { PartsType } from "../partsData.ts";
import MainTableColumns from "./MainTableColumns.ts";
import saveData from "../partsFunctions/SaveChangedData.tsx";
import addNewParts from "../partsFunctions/AddNewPart.tsx";
import { MainTableDataType } from "./MainTableValues.ts";
import CarSelect from "../../UI/CarSelect.tsx";
import addNewPartsMultiple from "../partsFunctions/addPartForMultiple.ts";
import {CarType} from "../../microservises/CarType.ts";
import {useQueryClient} from "react-query";
import isDelete from "../../../img/icons/noun-delete-34719.svg";
import DeleteIcon from "../../../img/icons/noun-delete-7406704.svg";
import {message, Modal} from "antd";
import DeletePartModalComponent from "../../modalComponents/DeletePartModal.tsx";
import {getAllCarsIn} from "../../listComponents/listFunctions/GetInCars.tsx";
import {NewPartsType} from "../newPartsData.ts";
import {NewPartsMultipleType} from "../newPartsMultipleData.ts";

interface MainTableProps {
    partsData: PartsType[];
    handleRefetch: () => Promise<void>;
    token: string | null;
    fetchNextPage: () => void;
    isFetchingNextPage: boolean;
}

const MainTable: React.FC<MainTableProps> = ({ partsData, handleRefetch, token, fetchNextPage, isFetchingNextPage }) => {
    const [editCell, setEditCell] = useState<{ rowId: string | null, columnId: string | null }>({ rowId: null, columnId: null });
    const [newPartId, setNewPartId] = useState<number>(0);
    const [isNewPart, setIsNewPart] = useState(false);
    const [isChangedCar, setIsChangedCar] = useState(false);
    const [cars, setCars] = useState<CarType[]>([]);
    const lastRowRef = useRef<HTMLTableRowElement>(null);
    const tableRef = useRef<HTMLTableElement>(null);
    const prevScrollHeightRef = useRef<number>(0);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const selectRef = useRef<HTMLDivElement | null>(null);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [editCells, setEditCells] = useState<{ rowId: string | null; columnId: string | null }[]>([]);
    const [isMultipleAdding, setIsMultipleAdding] = useState<boolean>(false);
    const queryClient = useQueryClient();
    const [modal, setModal] = useState<boolean>(false);

    const initialNewPartState: PartsType = {
        car_id: null,
        cost_client: null,
        id: null,
        in_f: null,
        in_p: null,
        name: null,
        p_date: null,
        price: null,
        user_login: null,
        version: null,
        car_name: null,
        full_name: null,
        count: null,
        is_deleted: null,
    };

    const [formData, setFormData] = useState<PartsType>(initialNewPartState);
    const [newPart, setNewPart] = useState<PartsType>(initialNewPartState);
    const [initialRowData, setInitialRowData] = useState<PartsType>(initialNewPartState);

    // ─── Хелперы оптимистичного кэша ───────────────────────────────────────────

    /** Добавляет элементы в pages[0] (самые новые → внизу таблицы после reverse+flat) */
    const addOptimisticPartsToCache = (parts: PartsType[]) => {
        queryClient.setQueryData('partsData', (old: any) => {
            if (!old || !old.pages || old.pages.length === 0) return old;
            const pages = [...old.pages];
            pages[0] = [...pages[0], ...parts];
            return { ...old, pages };
        });
    };

    /** Снимает флаг _optimistic после подтверждения сервером */
    const confirmOptimisticParts = (tempIds: string[]) => {
        queryClient.setQueryData('partsData', (old: any) => {
            if (!old) return old;
            const pages = old.pages.map((page: PartsType[]) =>
                page.map((item: PartsType) =>
                    item._tempId && tempIds.includes(item._tempId)
                        ? { ...item, _optimistic: false }
                        : item
                )
            );
            return { ...old, pages };
        });
    };

    /** Помечает элементы как _error (сервер вернул ошибку) */
    const errorOptimisticParts = (tempIds: string[]) => {
        queryClient.setQueryData('partsData', (old: any) => {
            if (!old) return old;
            const pages = old.pages.map((page: PartsType[]) =>
                page.map((item: PartsType) =>
                    item._tempId && tempIds.includes(item._tempId)
                        ? { ...item, _optimistic: false, _error: true }
                        : item
                )
            );
            return { ...old, pages };
        });
    };

    /** Удаляет элементы из кэша по tempId (для _error-строк) */
    const removePartsFromCache = (tempIds: string[]) => {
        queryClient.setQueryData('partsData', (old: any) => {
            if (!old) return old;
            const pages = old.pages.map((page: PartsType[]) =>
                page.filter((item: PartsType) => !(item._tempId && tempIds.includes(item._tempId)))
            );
            return { ...old, pages };
        });
    };

    // ─── Загрузка данных ────────────────────────────────────────────────────────

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const carsData = await getAllCarsIn(token);
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-expect-error
                setCars(carsData);
            } catch (error) {
                console.error('Не удалось получить данные о машинах:', error);
            }
        };
        void fetchCars();
    }, [token]);

    useEffect(() => {
        const maxId = partsData.reduce((max, part) => {
            // Оптимистичные элементы имеют id: null — не влияют на maxId
            const id = Number(part.id);
            return id > max ? id : max;
        }, 0);
        setNewPartId(maxId + 1);
    }, [partsData]);

    // ─── Данные таблицы ─────────────────────────────────────────────────────────

    const data: MainTableDataType[] = useMemo(() => {
        const transformedData = partsData.map(part => ({
            ...part,
            price: part.price === null ? null : Number(part.price),
            cost_client: part.cost_client === null ? null : Number(part.cost_client),
            in_p: part.in_p === null ? null : part.in_p.substring(0, 10),
            in_f: part.in_f === null ? null : part.in_f.substring(0, 10),
            p_date: part.p_date === null ? null : part.p_date.substring(0, 10),
            is_deleted: (part.is_deleted === null || part.is_deleted === 0) ? null : Number(part.is_deleted),
        }));
        transformedData.push({
            ...newPart,
            id: newPartId,
        });
        for (let i = 0; i < 15; i++){
            transformedData.push(initialNewPartState);
        }
        return transformedData;
    }, [newPart, newPartId, partsData]);

    const columns: Column<MainTableDataType>[] = useMemo(() => MainTableColumns, []);

    // ─── Обработчики ввода ──────────────────────────────────────────────────────

    const handleInputChange = (inputValue: React.ChangeEvent<HTMLInputElement>, field: string): void => {
        let value: string | number | null = inputValue.target.value;

        if (value == ""){
            value = null;
        }

        if (field === "in_f" && value !== null) {
            const selectedDate = new Date(value);
            selectedDate.setHours(0, 0, 0, 0);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate > today) {
                alert('Некорректная дата выезда.');
                return;
            }
        }

        setFormData(prevData => ({
            ...prevData,
            [field]: value
        }));

        if (isNewPart) {
            setNewPart(prevPart => ({
                ...prevPart,
                [field]: value,
            }));
        }
    };

    const handleInputChangeNumeric = (inputValue: React.ChangeEvent<HTMLInputElement>, field: string): void => {
        let value: string | number | null = inputValue.target.value.replace(/[^0-9]/g, "");

        if (value == ""){
            value = null;
        }

        setFormData(prevData => ({
            ...prevData,
            [field]: value
        }));

        if (isNewPart) {
            setNewPart(prevCar => ({
                ...prevCar,
                [field]: value
            }));
        }
    };

    const handleCarSelectChange = (carId: number) => {
        setFormData(prevData => ({
            ...prevData,
            car_id: carId,
        }));

        if (isNewPart) {
            setNewPart(prevPart => ({
                ...prevPart,
                car_id: carId
            }));
        } else {
            setIsChangedCar(true);
        }

        if (carId !== 0) {
            setNecessaryFieldEmpty(false);
        }
    };

    useEffect(() => {
        if (!isNewPart && isChangedCar) {
            void handleBlur();
            setEditCell({ rowId: null, columnId: null });
        }
    }, [formData.car_id]);

    // ─── Сохранение новой запчасти (одиночное) ──────────────────────────────────

    const handleSaveNewPart = async () => {
        // Проверяем, что хоть какое-то поле заполнено (не считая id и служебных _полей)
        const meaningfulFields: (keyof PartsType)[] = ['car_id', 'cost_client', 'in_f', 'in_p', 'name', 'p_date', 'price'];
        const isPartDataEmpty = meaningfulFields.every(key => newPart[key] === null);

        if (!isPartDataEmpty && !isSaving) {
            setIsSaving(true);

            // 1. Создаём оптимистичный элемент и мгновенно добавляем в кэш
            const tempId = `temp_${Date.now()}_${Math.random().toString(36).slice(2)}`;
            const optimisticItem: PartsType = {
                ...newPart,
                id: null,
                _tempId: tempId,
                _optimistic: true,
                _error: false,
            };
            addOptimisticPartsToCache([optimisticItem]);

            // 2. Сразу сбрасываем форму — пользователь видит запись в таблице
            setIsNewPart(false);
            setNewPart({ ...initialNewPartState });
            setFormData(initialNewPartState);
            setWrongRow(false);
            setEditCell({ rowId: null, columnId: null });
            setIsSaving(false);

            // 3. Отправляем на сервер
            const partToSend: NewPartsType = {
                car_id: optimisticItem.car_id,
                cost_client: optimisticItem.cost_client,
                in_f: optimisticItem.in_f,
                in_p: optimisticItem.in_p,
                name: optimisticItem.name,
                p_date: optimisticItem.p_date,
                price: optimisticItem.price,
            };
            const result = await addNewParts(partToSend, token);

            // 4. Обновляем кэш по результату
            if (result === 'success') {
                confirmOptimisticParts([tempId]);
            } else {
                errorOptimisticParts([tempId]);
                message.error(
                    'Не удалось сохранить запчасть. Строка отмечена красным — кликните по ней для повторной попытки.',
                    6
                );
            }
        }
    };

    // ─── Сохранение нескольких запчастей (массовое) ─────────────────────────────

    const handleSaveNewPartMultiple = async () => {
        const count = newPart.count ?? 0;
        if (newPart.car_id && newPart.car_id !== 0 && count > 0) {
            setIsSaving(true);

            // 1. Создаём N оптимистичных элементов
            const tempIds = Array.from({ length: count }, (_, i) =>
                `temp_${Date.now()}_${i}_${Math.random().toString(36).slice(2)}`
            );
            const optimisticItems: PartsType[] = tempIds.map(tempId => ({
                ...newPart,
                id: null,
                count: 1,
                _tempId: tempId,
                _optimistic: true,
                _error: false,
            }));
            addOptimisticPartsToCache(optimisticItems);

            // 2. Сбрасываем форму
            setIsNewPart(false);
            setNewPart({ ...initialNewPartState });
            setFormData(initialNewPartState);
            setWrongRow(false);
            setEditCells([{ rowId: null, columnId: null }]);
            setEditCell({ rowId: null, columnId: null });
            setIsMultipleAdding(false);
            setIsSaving(false);

            // 3. Отправляем на сервер
            const multiplePartToSend: NewPartsMultipleType = {
                car_id: newPart.car_id,
                cost_client: newPart.cost_client,
                in_f: newPart.in_f,
                in_p: newPart.in_p,
                name: newPart.name,
                p_date: newPart.p_date,
                price: newPart.price,
                count: count,
            };
            const result = await addNewPartsMultiple(multiplePartToSend, token);

            // 4. Обновляем кэш
            if (result === 'success') {
                confirmOptimisticParts(tempIds);
            } else {
                errorOptimisticParts(tempIds);
                message.error(
                    `Не удалось сохранить ${count} запчастей. Строки отмечены красным — кликните по любой для повторной попытки.`,
                    6
                );
            }
        }
    };

    useEffect(() => {
        setNewPart(prevState => ({
            ...prevState,
            count: editCells.length,
        }));
    }, [editCells.length]);

    // ─── Сохранение изменения существующей строки ────────────────────────────────

    const handleSaveEdit = async () => {
        if (JSON.stringify(formData) !== JSON.stringify(initialRowData)) {
            await saveData(formData, handleRefetch, token);
        }
        setIsChangedCar(false);
    };

    const handleBlur = async () => {
        if (isMultipleAdding) {
            await handleSaveNewPartMultiple();
        } else if (isNewPart) {
            await handleSaveNewPart();
        } else {
            await handleSaveEdit();
        }
    };

    // ─── Клик по ячейке ─────────────────────────────────────────────────────────

    const handleCellClick = async (row: Row<MainTableDataType>, columnId: string) => {
        // Не взаимодействуем с элементами, которые сейчас сохраняются
        if (row.original._optimistic) return;

        // _error-элемент: убираем из кэша, переносим данные в форму для повторной отправки
        if (row.original._error && row.original._tempId) {
            removePartsFromCache([row.original._tempId]);
            const retryData: PartsType = {
                ...row.original,
                _tempId: undefined,
                _error: false,
                _optimistic: false,
                id: null,
            };
            setNewPart(retryData);
            setFormData(retryData);
            setInitialRowData(retryData);
            setEditCell({ rowId: null, columnId: null });
            setIsNewPart(true);
            message.info('Данные перенесены в строку добавления. Исправьте и нажмите Enter.', 4);
            return;
        }

        if (editCells.length > 1) {
            setIsMultipleAdding(true);
        }
        if (isNewPart && (row.original.id !== newPartId) &&
            !editCells.some(cell => cell.rowId === row.id && cell.columnId === columnId
                && editCells.length !== 1)) {
            await handleBlur();
        }
        if (editCell.rowId === row.id && editCell.columnId !== columnId) {
            setInitialRowData(formData);
        } else if (editCell.rowId !== row.id) {
            setFormData(row.original);
            setInitialRowData(row.original);
        }
        setEditCell({ rowId: row.id, columnId });
        setIsNewPart(row.original.id === newPartId || row.original.id === null);
        if (row.original.id === null) {
            setWrongRow(true);
        } else {
            setWrongRow(false);
        }
        setTimeout(() => {
            if (columnId !== "full_name" && inputRef.current) {
                inputRef.current.focus();
            } else if (columnId === "full_name" && selectRef.current) {
                selectRef.current.focus();
            }
        }, 0);
    };

    const handleCellTab = (row: Row<MainTableDataType>, columnId: string) => {
        void handleCellClick(row, columnId);
    };

    // ─── Мышь (множественное выделение) ─────────────────────────────────────────

    const handleMouseDown = (event: MouseEvent, row: Row<MainTableDataType>) => {
        // Не вовлекаем оптимистичные/_error строки в множественное выделение
        if (row.original._optimistic || row.original._error) return;

        const target = event.target as HTMLElement;
        const rowId = target.getAttribute('data-row-id');
        const columnId = target.getAttribute('data-column-id');
        if ((row.original.id === newPartId || row.original.id === null) && !row.original._tempId &&
            !editCells.some(cell => cell.rowId === rowId && cell.columnId === columnId)) {
            if (editCells.length > 1) {
                setIsMultipleAdding(true);
            }
            if (rowId && columnId) {
                setEditCells([{ rowId, columnId }]);
            }
        } else {
            setEditCells([{ rowId: null, columnId: null }]);
        }
    };

    const handleMouseMove = (event: MouseEvent, row: Row<MainTableDataType>) => {
        if (row.original._optimistic || row.original._error) return;

        event.preventDefault();
        if (event.buttons === 1 && (row.original.id === newPartId || row.original.id === null) && !row.original._tempId) {
            const target = event.target as HTMLElement;
            const rowId = target.getAttribute('data-row-id');
            const columnId = target.getAttribute('data-column-id');
            if (editCells.length > 1) {
                setIsMultipleAdding(true);
            }
            if (rowId && columnId) {
                setEditCells(prevCells => {
                    const newCells = [...prevCells];
                    if (!newCells.some(cell => cell.rowId === rowId && cell.columnId === columnId) &&
                        !newCells.some(cell => cell.columnId !== columnId)) {
                        newCells.push({ rowId, columnId });
                    }
                    return newCells;
                });
            }
        }
    };

    // ─── Клавиатура ─────────────────────────────────────────────────────────────

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Enter') {
            void handleBlur();
            setEditCell({ rowId: null, columnId: null });
        }
    };

    const handleTab = (event: React.KeyboardEvent<HTMLTableCellElement>, rowIndex: number, cellIndex: number) => {
        if (event.key === 'Tab') {
            event.preventDefault();
            const cells = tableRef.current?.querySelectorAll('td') ?? [];
            const currentCellIndex = rowIndex * columns.length + cellIndex;
            const nextIndex = event.shiftKey ? currentCellIndex - 1 : currentCellIndex + 1;

            if (nextIndex >= 0 && nextIndex < cells.length) {
                const nextCell = cells[nextIndex];
                nextCell.focus();

                const nextRowIndex = Math.floor(nextIndex / columns.length);
                const nextCellIndex = nextIndex % columns.length;
                const row = rows[nextRowIndex];
                const columnId = columns[nextCellIndex]?.id;

                if (columnId) {
                    handleCellTab(row, columnId);
                }
            }
        }
    };

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    });

    // ─── Форматирование ──────────────────────────────────────────────────────────

    const formatCurrency = (value: number | null): string => {
        return value === null || value == 0 ? "" : (value).toLocaleString('ru-RU', {
            maximumFractionDigits: 0,
        });
    };

    const formatDate = (value: string | null): string => {
        return value === null ? "" : (value).substring(0, 10);
    };

    // ─── react-table ─────────────────────────────────────────────────────────────

    const {
        getTableProps,
        getTableBodyProps,
        rows,
        prepareRow,
        headerGroups
    } = useTable({ data, columns });

    // ─── Скролл ──────────────────────────────────────────────────────────────────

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
    }, []);

    useEffect(() => {
        if (prevScrollHeightRef.current > 0) {
            const diff = document.documentElement.scrollHeight - prevScrollHeightRef.current;
            if (diff > 0) {
                window.scrollBy(0, diff);
                console.log(`[ScrollRestore] +${diff}px (новых строк добавлено сверху)`);
            }
            prevScrollHeightRef.current = 0;
        }
    }, [partsData]);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = Math.round(window.scrollY);
            if (scrollY < 150 && !isFetchingNextPage) {
                console.log(`[Scroll] window.scrollY=${scrollY} — triggering fetchNextPage`);
                prevScrollHeightRef.current = document.documentElement.scrollHeight;
                void fetchNextPage();
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [fetchNextPage, isFetchingNextPage]);

    // ─── Обязательное поле ───────────────────────────────────────────────────────

    const [necessaryFieldEmpty, setNecessaryFieldEmpty] = useState<boolean>(false);
    const [wrongRow, setWrongRow] = useState<boolean>(false);

    useEffect(() => {
        setNewPart(prevState => ({
            ...prevState,
            car_name: cars.find(car => car.id === prevState.car_id)?.name ?? null,
        }));
    }, [newPart.car_id, cars]);

    useEffect(() => {
        if (isNewPart && (newPart.car_id == 0 || newPart.car_id === null)) {
            setNecessaryFieldEmpty(true);
        } else {
            setNecessaryFieldEmpty(false);
        }
    }, [isNewPart, newPart.car_id]);

    // ─── Рендер ──────────────────────────────────────────────────────────────────

    return (
        <section className="parts__main-table">
            <div className="table-container">
                {isFetchingNextPage && (
                    <div style={{ textAlign: 'center', padding: '8px', color: '#888' }}>
                        Загружаем данные...
                    </div>
                )}
                <table ref={tableRef} className="parts__main-table__table" {...getTableProps()}>
                    <thead className="parts__main-table__thead">
                        {headerGroups.map((headerGroup) => {
                            const { key, ...restHeaderGroupProps }
                                = headerGroup.getHeaderGroupProps();
                            return (
                                <tr className="parts__main-table__columns" key={key} {...restHeaderGroupProps}>
                                    {headerGroup.headers.map((column) => {
                                        const { key, ...restColumn } = column.getHeaderProps();
                                        return (
                                            <th className="parts__main-table__column-name" key={key} {...restColumn}>
                                                {column.render("Header") !== null && column.render("Header") !== undefined && (
                                                    column.id === "is_deleted" ?
                                                        <img alt={"удалить"} className={"parts__main-table__column-name__img"}
                                                             src={isDelete}/>
                                                        :
                                                        column.render("Header")
                                                )}
                                            </th>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </thead>
                    <tbody className="parts__main-table__tbody" {...getTableBodyProps()}>
                        {rows.map((row, rowIndex) => {
                            prepareRow(row);
                            const { key, ...restRowProps } = row.getRowProps();
                            const isLastRow = row.original.id === newPartId;
                            const isOptimisticRow = !!row.original._optimistic;
                            const isErrorRow = !!row.original._error;

                            return (
                                <tr
                                    className={`parts__main-table__values
                                        ${wrongRow && row.original.id === newPartId ? 'parts__main-table__new-part' : ""}
                                        ${isOptimisticRow ? 'parts__main-table__row--saving' : ""}
                                        ${isErrorRow ? 'parts__main-table__row--error' : ""}
                                    `}
                                    key={key}
                                    {...restRowProps}
                                    ref={isLastRow ? lastRowRef : null}
                                >
                                    {row.cells.map((cell, cellIndex) => {
                                        const { key, ...restCellProps } = cell.getCellProps();
                                        const isEditMode = (editCell.rowId === row.id && editCell.columnId === cell.column.id);
                                        const isMultipleAddingTable = (editCells.length > 1) && editCells.some(someCell => someCell.rowId === row.id && someCell.columnId === cell.column.id);

                                        return (
                                            <td
                                                data-row-id={row.id}
                                                data-column-id={cell.column.id}
                                                className={`parts__main-table__value
                                                ${
                                                    ["is_deleted"].includes(cell.column.id)
                                                        ? "parts__main-table__value__img"
                                                        : ""
                                                }
                                                ${row.original.id === newPartId && cell.column.id === "car_name" && necessaryFieldEmpty ? 'parts__main-table__necessary-field' : ""}
                                                ${isEditMode && cell.column.id === "car_name" ? "parts__main-table__value__select" : ""}
                                                ${cell.column.id === "price" || cell.column.id === "cost_client" || cell.column.id === "is_deleted" ? "parts__main-table__value__money" : ""}
                                                `}
                                                key={key}
                                                tabIndex={0}
                                                onClick={() => {
                                                    if (cell.column.id !== "id") {
                                                        void handleCellClick(row, cell.column.id);
                                                    } else {
                                                        setEditCell({ rowId: null, columnId: null });
                                                    }
                                                }}
                                                onMouseDown={
                                                    (event: React.MouseEvent<HTMLTableDataCellElement>) => { handleMouseDown(event.nativeEvent, row); }
                                                }
                                                onMouseMove={(event: React.MouseEvent<HTMLTableDataCellElement>) => { handleMouseMove(event.nativeEvent, row); }}
                                                onMouseEnter={(event: React.MouseEvent<HTMLTableDataCellElement>) => { handleMouseMove(event.nativeEvent, row); }}
                                                onFocus={() => {
                                                    handleCellTab(row, cell.column.id);
                                                }}
                                                onKeyDown={(event) => {
                                                    handleTab(event, rowIndex, cellIndex);
                                                }}
                                                {...restCellProps}
                                            >
                                                {!isEditMode && !isMultipleAddingTable &&
                                                    (["in_p", "in_f", "p_date"].includes(cell.column.id) ? formatDate(cell.value as string)
                                                        : ["cost_client", "price"].includes(cell.column.id)
                                                        ? formatCurrency(cell.value as number)
                                                        : cell.column.id === "is_deleted"
                                                            ? null
                                                        : cell.value)
                                                }
                                                {/* Кнопка удаления */}
                                                {cell.column.id === "is_deleted" && (
                                                    <img
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            if (isOptimisticRow) {
                                                                // Нельзя удалить пока сохраняется
                                                                return;
                                                            }
                                                            if (isErrorRow && row.original._tempId) {
                                                                // Удаляем из кэша без обращения к серверу
                                                                removePartsFromCache([row.original._tempId]);
                                                                return;
                                                            }
                                                            setModal(true);
                                                        }}
                                                        style={{
                                                            height: "20px",
                                                            width: "auto",
                                                            opacity: isOptimisticRow ? 0.3 : 1,
                                                            cursor: isOptimisticRow ? 'not-allowed' : 'pointer',
                                                        }}
                                                        src={DeleteIcon}
                                                        alt="Delete"
                                                    />
                                                )}
                                                {isEditMode && ["price", "cost_client"].includes(cell.column.id) &&
                                                    <input
                                                        ref={inputRef}
                                                        value={(formData[cell.column.id as keyof PartsType] as string | number | null) ?? ""}
                                                        onChange={(inputValue) => {
                                                            handleInputChangeNumeric(inputValue, cell.column.id);
                                                        }}
                                                        onBlur={() => {
                                                            if (!isNewPart && editCell.rowId === row.id) {
                                                                void handleBlur();
                                                            }
                                                        }}
                                                    />}
                                                {isEditMode && ["p_date", "in_f", "in_p"].includes(cell.column.id) &&
                                                    <input
                                                        ref={inputRef}
                                                        type={"date"}
                                                        value={(formData[cell.column.id as keyof PartsType] as string | number | null) ?? ""}
                                                        onChange={(inputValue) => {
                                                            handleInputChange(inputValue, cell.column.id);
                                                        }}
                                                        onBlur={() => {
                                                            if (!isNewPart && editCell.rowId === row.id) {
                                                                void handleBlur();
                                                            }
                                                        }}
                                                    />}
                                                {isEditMode && ["name"].includes(cell.column.id) &&
                                                    <input
                                                        ref={inputRef}
                                                        value={(formData[cell.column.id as keyof PartsType] as string | number | null) ?? ""}
                                                        onChange={(inputValue) => {
                                                            handleInputChange(inputValue, cell.column.id);
                                                        }}
                                                        onBlur={() => {
                                                            if (!isNewPart && editCell.rowId === row.id) {
                                                                void handleBlur();
                                                            }
                                                        }}
                                                    />}
                                                {(isMultipleAddingTable || isEditMode) && cell.column.id === "car_name" &&
                                                    <CarSelect
                                                        token={token}
                                                        handleCarSelectChange={handleCarSelectChange}
                                                        initialCarId={row.original.car_id ?? newPart.car_id}
                                                        options={cars.map(car => ({
                                                            value: car.id,
                                                            label: car.name
                                                        }))}
                                                        text={"Выберите машину"}
                                                        onClick={(event) => { event.stopPropagation(); }}
                                                    />}
                                            </td>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            <Modal
                open={modal}
                onCancel={() => {
                    setModal(false);
                    return undefined;
                }}
                footer={null}
            >
                <DeletePartModalComponent
                    modalData={formData}
                    setModalDelete={setModal}
                    handleRefetch={handleRefetch}
                    token={token}
                />
            </Modal>
        </section>
    );
};

export default MainTable;
