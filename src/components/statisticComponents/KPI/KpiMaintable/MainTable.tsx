import React, {useEffect, useMemo, useRef, useState} from "react";
import {Column, Row, useTable} from "react-table";
import {KpiType} from "../KpiData.ts";
import {MainTableDataType} from "./MainTableValue.ts";
import MainTableColumns from "./MainTableColumns.ts";
import "../../../../style/tableStyles/kpi.scss";
import saveData from "../KPIFunctions/saveKPIDATA.ts";

interface MainTableType {
    mainTableData: KpiType[];
    handleRefetch: () => Promise<void>;
    token: string | null;
    salary: number;
}

const MainTable: React.FC<MainTableType> = ({mainTableData, handleRefetch, token, salary}) => {
    const [editCell, setEditCell] = useState<{ rowId: string | null, columnId: string | null }>({ rowId: null, columnId: null });
    const tableRef = useRef<HTMLTableElement>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);

    const initialRowState: KpiType = {
            efficiency: "",
            weight: 0,
            plan: 100,
            fact: null,
            percent: null,
            notion: "",
            id: 0,
    }

    const [formData, setFormData] = useState<KpiType>(initialRowState);
    const [initialRowData, setInitialRowData] = useState<KpiType>(initialRowState);

    const data: MainTableDataType[] = useMemo(() => {
        const transformedData = mainTableData.map(table => ({
            ...table,
            percent: table.percent = Number(((table.percent ?? 0) * 100).toFixed(1)),
        }));
        return [...transformedData, initialRowState];
    }, [mainTableData]);

    const columns: Column<MainTableDataType>[] = useMemo(() => MainTableColumns,[]);

    const total_one = useMemo(() => {
        return data.reduce((total, item) => {
            const weight = item.weight * 0.01 || 0; // Если weight равен null или undefined, используем 0
            const fact = item.percent ?? 0; // Если fact равен null или undefined, используем 0
            return total + (weight * fact);
        }, 0);
    }, [data]);

    const handleInputChange = (inputValue: React.ChangeEvent<HTMLInputElement>, field: string): void => {
        const value: string | number | null = inputValue.target.value;

        setFormData(prevData => ({
            ...prevData,
            [field]: value
        }));
    };

    const handleSaveEdit = async () => {
        if (JSON.stringify(formData) !== JSON.stringify(initialRowData)){
            await saveData(formData, handleRefetch, token);
        }
    };

    const handleBlur = async () => {
        await handleSaveEdit();
    };

        const handleCellClick = async (row: Row<MainTableDataType>, columnId: string, ) => {
        if(editCell.rowId !== row.id && editCell.columnId !== columnId){
            await handleBlur();
        }
        if (editCell.rowId === row.id && editCell.columnId !== columnId) {
            setInitialRowData(formData);
        } else if (editCell.rowId !== row.id){
            setFormData(row.original);
            setInitialRowData(row.original);
        }
        setEditCell({ rowId: row.id, columnId });

        setTimeout(() => {
            if (columnId === "fact" && inputRef.current) {
                inputRef.current.focus();
            }
        }, 0);
    };

    const handleCellTab = (row: Row<MainTableDataType>, columnId: string) => {
         void handleCellClick(row, columnId);
    }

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

    const {
        getTableProps,
        getTableBodyProps,
        rows,
        prepareRow,
        headerGroups
    } = useTable({data, columns});

    return (
        <section className="main-table">
            <div className="table-container">
                <table ref={tableRef} className="main-table__table" {...getTableProps()}>
                    <thead className="main-table__thead">
                    {headerGroups.map((headerGroup) => {
                        const {key, ...restHeaderGroupProps} =
                            headerGroup.getHeaderGroupProps();
                        return (
                            <tr className="main-table__columns" key={key} {...restHeaderGroupProps}>
                                {headerGroup.headers.map((column) => {
                                    const {key, ...restColumn} = column.getHeaderProps();
                                    return (
                                        <th className="main-table__column-name" key={key} {...restColumn}>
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
                    <tbody className="main-table__tbody" {...getTableBodyProps()}>
                    {rows.map((row, rowIndex) => {
                        prepareRow(row);
                        const {key, ...restRowProps} = row.getRowProps();
                        return (
                            <tr
                                className={`main-table__values`}
                                key={key}
                                {...restRowProps}
                            >
                                {row.cells.map((cell, cellIndex) => {
                                    const {key, ...restCellProps} = cell.getCellProps();
                                    const isEditMode = (editCell.rowId === row.id && editCell.columnId === cell.column.id);
                                    return (

                                        <td
                                            className={`kpi__value 
                                                ${["efficiency", "notion",].includes(cell.column.id) ? "main-table__value__literal" : ""}
                                            `}
                                            key={key}
                                            tabIndex={0}
                                            onClick={() => {
                                                if (cell.column.id === "fact") {
                                                    void handleCellClick(row, cell.column.id);
                                                }
                                            }}
                                            onFocus={() => {
                                                if (cell.column.id === "fact") {
                                                    handleCellTab(row, cell.column.id);
                                                }
                                            }}
                                            onKeyDown={(event) => {
                                                    handleTab(event, rowIndex, cellIndex);
                                            }}
                                            {...restCellProps}
                                        >
                                            {!isEditMode &&
                                                // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
                                                    ((row.original.id !== 0)&&(["plan", "fact", "percent"].includes(cell.column.id)) ? (cell.value as string ?? "0") + "%"
                                                        : cell.render("Cell"))
                                            }
                                            {!isEditMode &&
                                                cell.column.id === "percent" && row.original.id === 0 && total_one
                                            }
                                            {!isEditMode &&
                                                cell.column.id === "notion" && row.original.id === 0 && (total_one * 0.01 * salary)
                                            }
                                            {isEditMode && ["fact"].includes(cell.column.id) &&
                                                    <input
                                                        ref={inputRef}
                                                        type={"number"}
                                                        value={formData[cell.column.id as keyof KpiType] ??  ""}
                                                        onChange={(inputValue) => {
                                                            handleInputChange(inputValue, cell.column.id);
                                                        }}
                                                        onBlur={() => {
                                                            void handleBlur();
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
        </section>
    );

}

export default MainTable;