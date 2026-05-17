import React, { useEffect, useMemo, useRef, useState } from 'react';
import "../../../../style/tableStyles/main-table.scss";
import { DebtDataType } from "../GlobalCashRegisterFunctions/DebtDataType.ts";
import { DebtTableValuesType } from "./DebtTableValues.ts";
import { Column, Row, useTable } from "react-table";
import DebtTableColumns from "./DebtTableColumns.ts";
import saveData from "../../../listComponents/listFunctions/SaveChangedData.tsx";

interface DebtTableProps {
    debtData: DebtDataType[];
    handleRefetch: () => Promise<void>;
    token: string | null;
}

const DebtMainTable: React.FC<DebtTableProps> = ({ debtData, handleRefetch, token }) => {
    const [editCell, setEditCell] = useState<{ rowId: string | null, columnId: string | null }>({ rowId: null, columnId: null });
    const tableRef = useRef<HTMLTableElement>(null);
    const selectRef = useRef<HTMLDivElement | null>(null);

    const initialNewCarState: DebtDataType = {
        id: null,
        version: null,
        name: null,
        contacts: null,
        in_plan: null,
        in_fact: null,
        out_plan: null,
        out_fact: null,
        price: null,
        prepayment: null,
        info: null,
        pay_type: null,
        client_name: null,
    };

    const [formData, setFormData] = useState<DebtDataType>(initialNewCarState);
    const [initialRowData, setInitialRowData] = useState<DebtDataType>(initialNewCarState);

    const data: DebtTableValuesType[] = useMemo(() => {
        const transformedData = debtData.map(table => ({
            ...table,
            in_plan: table.in_plan === null ? null : table.in_plan.substring(0, 10),
            in_fact: table.in_fact === null ? null : table.in_fact.substring(0, 10),
            out_plan: table.out_plan === null ? null : table.out_plan.substring(0, 10),
            out_fact: table.out_fact === null ? null : table.out_fact.substring(0, 10),
        }));

        return transformedData;
    }, [debtData]);

    const columns: Column<DebtTableValuesType>[] = useMemo(() => DebtTableColumns, []);

    const handleSelectChange = (inputValue: React.ChangeEvent<HTMLSelectElement>): void => {
        const selected = String(inputValue.target.value);
        setFormData((prevData) => ({
            ...prevData,
            pay_type: selected
        }));
    };

    const handleSaveEdit = async () => {
        if (JSON.stringify(formData) !== JSON.stringify(initialRowData)) {
            await saveData(formData, handleRefetch, token);
        }
    };

    const handleBlur = async () => {
        await handleSaveEdit();
    };

    const handleCellClick = async (row: Row<DebtTableValuesType>, columnId: string, ) => {
        if (editCell.rowId !== row.id && editCell.columnId !== columnId) {
            await handleBlur();
        }
        if (editCell.rowId === row.id && editCell.columnId !== columnId) {
            setInitialRowData(formData);
        } else if (editCell.rowId !== row.id) {
            setFormData(row.original);
            setInitialRowData(row.original);
        }
        setEditCell({ rowId: row.id, columnId });

        setTimeout(() => {
            if (columnId === "name" && selectRef.current) {
                selectRef.current.focus();
            }
        }, 0);
    };


    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Enter') {
            void handleBlur();
            setEditCell({ rowId: null, columnId: null });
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
    } = useTable({ data, columns });

    return (
        <section className="main-table">
            <div className="table-container">
                <table ref={tableRef} className="main-table__table" {...getTableProps()}>
                    <thead className="main-table__thead">
                    {headerGroups.map((headerGroup) => {
                        const { key, ...restHeaderGroupProps }
                            = headerGroup.getHeaderGroupProps();
                        return (
                            <tr className="main-table__columns" key={key} {...restHeaderGroupProps}>
                                {headerGroup.headers.map((column) => {
                                    const { key, ...restColumn } = column.getHeaderProps();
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
                    {rows.map((row) => {
                        prepareRow(row);
                        const { key, ...restRowProps } = row.getRowProps();
                        return (
                            <tr
                                className={`main-table__values`}
                                key={key}
                                {...restRowProps}
                            >
                                {row.cells.map((cell) => {
                                    const { key, ...restCellProps } = cell.getCellProps();
                                    const isEditMode = (editCell.rowId === row.id && editCell.columnId === cell.column.id);
                                    return (
                                        <td
                                            className={`main-table__value`}
                                            key={key}
                                            onClick={() => {
                                                if (cell.column.id === "pay_type") {
                                                    void handleCellClick(row, cell.column.id);
                                                } else {
                                                    void handleBlur();
                                                    setEditCell({ rowId: null, columnId: null });
                                                }
                                            }}
                                            {...restCellProps}
                                        >
                                            {!isEditMode && cell.render("Cell")}
                                            {isEditMode && cell.column.id === "pay_type" &&
                                                <select
                                                    value={formData.pay_type ?? ""}
                                                    onChange={(inputValue) => {
                                                        handleSelectChange(inputValue);
                                                    }}
                                                    onBlur={() => {
                                                        void handleBlur();
                                                    }}
                                                >
                                                    <option value="" disabled>Выберите способ оплаты</option>
                                                    <option value="нал">нал</option>
                                                    <option value="безнал">безнал</option>
                                                    <option value="долг">долг</option>
                                                </select>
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
};

export default DebtMainTable;
