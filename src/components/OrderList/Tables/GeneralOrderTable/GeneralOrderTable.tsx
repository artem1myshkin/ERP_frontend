import React, {useEffect, useMemo, useRef, useState} from "react";
import "../../../../style/tableStyles/general-table.scss";
import {Row, useTable} from "react-table";
import { MainGeneralTableDataType } from "./GeneralTableType.ts";
import MainGeneralTableColumns, { MainGeneralTableColumnsType } from "./GeneralTableColumns.ts";
import { OrderActType } from "../../../listComponents/OrderAct.ts";
import {ListType} from "../../../listComponents/ListData.ts";
import saveData from "../../../listComponents/listFunctions/SaveChangedData.tsx";
import {formatCurrency} from "../../../../utilities/valuesFormating.ts";
import SetPrepaymentTypeModalComponent from "../../../modalComponents/PrepaymentTypeModal.tsx";
import {Modal} from "antd";

interface GeneralOrderTableProps {
    data: MainGeneralTableDataType[];
    actData: OrderActType;
    handleRefetch: () => Promise<void>;
    token: string | null;
    details: number;
    price: number;
}

const GeneralOrderTable: React.FC<GeneralOrderTableProps> = ({ data, token, handleRefetch, details, price }) => {
    const [editCell, setEditCell] = useState<{rowId: string | null, columnId: string | null}>({rowId: null, columnId: null});
    const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
    const [modalPrepayment, setModalPrepayment] = useState<boolean>(false);
    const [isPaytype, setIsPayType] = useState<string>("");
    const tableRef = useRef<HTMLTableElement>(null);

    const initialNewCarState: ListType = {
        id: null,
        version: null,
        user_login: null,
        name: null,
        contacts: null,
        priem: null,
        in_plan: null,
        in_fact: null,
        out_plan: null,
        out_fact: null,
        price: null,
        prepayment: null,
        info: null,
        detail: null,
        details: null,
        status: null,
        pay_type: null,
        costs: null,
        materials: null,
        paint: null,
        employeeSalary: null,
        full_name: null,
        full_in: null,
        full_out: null,
        client_name: null,
        prepayment_paytipe: null,
        is_deleted: null,
        dbr : null,
        employeePay: null,
        profit: null,
        detailStatus: null,
    };
    const [formData, setFormData] = useState<ListType>(initialNewCarState);
    const [initialRowData, setInitialRowData] = useState<ListType>(initialNewCarState);
    const [modalData, setModalData] = useState<ListType>(initialNewCarState);

    const updatedData = useMemo(() => {
        return data.map((item) => ({
            ...item,
            details: details,
            price: price
        }));
    }, [data, details, price]);

    const columns: MainGeneralTableColumnsType[] = useMemo(() => MainGeneralTableColumns, []);

    const handleInputChange = (inputValue: React.ChangeEvent<HTMLInputElement>, field: string): void => {
        let value: string | number | null = inputValue.target.value;

        if (value === "") {
            value = null;
        }

        setFormData(prevData => ({
            ...prevData,
            [field]: value
        }));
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

        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        if (field == "prepayment" && value !== null && value !== undefined && Number(value) !== 0) {
            setIsPayType("prepayment");
        }
    };

    const handleSaveEdit = async () => {
        //console.log("saving some data ", formData.out_fact, " ", formData.pay_type);
        if (JSON.stringify(formData) !== JSON.stringify(initialRowData)) {
            await saveData(formData, handleRefetch, token);
        }
    };

    const handleBlur = async () => {
        if (isPaytype === "prepayment" && formData.prepayment !== null && formData.prepayment !== 0) {
            setModalData({...formData});
            setEditCell({ rowId: null, columnId: null });
            setModalPrepayment(true);
        } else {
            await handleSaveEdit();
        }
        setIsPayType("");
    };

    const handleCellClick =  (row: Row<MainGeneralTableDataType>, columnId: string) => {
        if (editCell.rowId === row.id && editCell.columnId !== columnId) {
            setInitialRowData(formData);
        } else if (editCell.rowId !== row.id){
            setFormData(row.original);
            setInitialRowData(row.original);
        }
        setEditCell({ rowId: row.id, columnId });
        setTimeout(() => {
            if (inputRefs.current[columnId]) {
                inputRefs.current[columnId]?.focus();
            }
        }, 0);
    };

    const handleCellTab = (row: Row<MainGeneralTableDataType>, columnId: string) => {
        handleCellClick(row, columnId);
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
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-expect-error
                const columnId = columns[nextCellIndex]?.id;

                if (columnId) {
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-expect-error
                    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                    handleCellTab(row, columnId);
                }
            }
        }
    };

    useEffect(() => {
        if (data[0].price != price) {
            console.log("cause 2", data[0].price, price)
            const formDataSave = {...data[0], price: price}
            void saveData(formDataSave, handleRefetch, token);
        }
    }, [details]);

    useEffect(() => {
        const handleKeyDownLocal = (event: KeyboardEvent) => {
            if (event.key === 'Enter') {
                // Ваша логика для добавления данных в таблицу
                handleKeyDown(event);
            }
        };

        const tableElement = tableRef.current;
        if (tableElement) {
            tableElement.addEventListener('keydown', handleKeyDownLocal);
            return () => {
                tableElement.removeEventListener('keydown', handleKeyDownLocal);
            };
        }
    }, [handleKeyDown]);

    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        rows,
        prepareRow,
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
    } = useTable({ data: updatedData, columns });

    return (
        <div className="general-table_2">
            <h1 className="general-table__title">Акт приема-передачи</h1>
            <div className="table-container">
                <div className="general-table__inner">
                    <table ref={tableRef} {...getTableProps()}>
                        <thead>
                        {headerGroups.map((headerGroup) => {
                            const { key, ...restHeaderGroupProps } = headerGroup.getHeaderGroupProps();
                            return (
                                <tr key={key} {...restHeaderGroupProps}>
                                    {headerGroup.headers.map((column) => {
                                        const { key, ...restColumn } = column.getHeaderProps();
                                        return (
                                            <th
                                                className="general-table__column-name"
                                                key={key}
                                                {...restColumn}
                                            >
                                                {column.render("Header") !== null &&
                                                    column.render("Header") !== undefined &&
                                                    (Array.isArray(column.render("Header"))
                                                        ? (column.render("Header") as string[]).map((item: string, index: number) => (
                                                            <div key={index}>{item}</div>
                                                        ))
                                                        : column.render("Header"))}
                                            </th>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                        </thead>
                        <tbody {...getTableBodyProps}>
                        {rows.map((row, rowIndex) => {
                            prepareRow(row);
                            const { key, ...restRowProps } = row.getRowProps();
                            return (
                                <tr key={key} {...restRowProps}>
                                    {row.cells.map((cell, cellIndex) => {
                                        const isEditMode = editCell.rowId === row.id && editCell.columnId === cell.column.id;
                                        const { key, ...restCellProps } = cell.getCellProps();
                                        return (
                                            <td
                                                className="general-table__column-value"
                                                key={key}
                                                tabIndex={0}
                                                onClick={() => {
                                                    //setSecondInput(false);
                                                    if (
                                                        cell.column.id === "name" ||
                                                        cell.column.id === "contacts" ||
                                                        cell.column.id === "client_name" ||
                                                        cell.column.id === "info" ||
                                                        cell.column.id === "prepayment"
                                                    ) {
                                                        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                                        // @ts-expect-error
                                                         handleCellClick(row, cell.column.id);
                                                    } else {
                                                        setEditCell({rowId: null, columnId: null});
                                                    }
                                                }}
                                                onFocus={() => {
                                                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                                    // @ts-expect-error
                                                    handleCellTab(row, cell.column.id);
                                                }}
                                                onKeyDown={(event) => {
                                                    handleTab(event, rowIndex, cellIndex);
                                                }}
                                                {...restCellProps}
                                            >
                                                {!isEditMode && (
                                                    ["price", "prepayment", "details", "clientDetail", "costs", "materials", "paint", "employeeSalary"].includes(cell.column.id)
                                                        ? formatCurrency(cell.value as number)
                                                        : cell.render("Cell")
                                                )}
                                                {isEditMode &&
                                                    ["name", "info", "contacts", "client_name"].includes(cell.column.id) && (
                                                        <input
                                                            ref={(el) => inputRefs.current[cell.column.id] = el}
                                                            value={(formData[cell.column.id as keyof ListType] ?? "").toString()}
                                                            onChange={(inputValue) => {
                                                                handleInputChange(inputValue, cell.column.id);
                                                            }}
                                                            onBlur={() => {
                                                                    void handleBlur();
                                                            }
                                                            }
                                                        />
                                                    )}
                                                {isEditMode &&
                                                    ["prepayment"].includes(cell.column.id) && (
                                                        <input
                                                            ref={(el) => inputRefs.current[cell.column.id] = el}
                                                            value={formData[cell.column.id as keyof ListType] === null ? ""
                                                                : Number(formData[cell.column.id as keyof ListType])}
                                                            onChange={(inputValue) => {
                                                                handleInputChangeNumeric(inputValue, cell.column.id);
                                                            }}
                                                            onBlur={() => {
                                                                    void handleBlur();
                                                            }
                                                            }
                                                        />
                                                    )}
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
            <Modal
                open={modalPrepayment}
                onCancel={() => {
                    setModalPrepayment(false);
                    return undefined;
                }}
                footer={null}
            >
                <SetPrepaymentTypeModalComponent
                    modalData={modalData}
                    setModalRelease={setModalPrepayment}
                    handleRefetch={handleRefetch}
                    token={token}
                />
            </Modal>
        </div>
    );
};

export default GeneralOrderTable;
