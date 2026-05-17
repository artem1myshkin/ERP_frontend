import React, {useEffect, useMemo, useRef, useState} from "react";
import OrderPartsColumns from "./OrderPartsColumns.ts";
import {OrderPartsTableType} from "./OrderPartsValues.ts";
import {Column, Row, useTable} from "react-table";
import {Modal} from "antd";
import isDelete from "../../../../img/icons/noun-delete-34719.svg";
import DeleteIcon from "../../../../img/icons/noun-delete-7406704.svg";
import {OrderPartsType} from "../../OrderPartsType.ts";
import saveOrderPartData from "../../Functions/saveEditedOrderPart.ts";
import addNewOrderPart from "../../Functions/addNewOrderPart.ts";
import {formatCurrency} from "../../../../utilities/valuesFormating.ts";
import DeletePartModalComponent from "../../../modalComponents/DeletePartModal.tsx";
import {OrderActListType} from "../../../listComponents/OrderActList.ts";
import createActList from "../../../listComponents/listFunctions/CreateActList.ts";
import createAct from "../../../listComponents/listFunctions/CreateAct.ts";
import {OrderActType} from "../../../listComponents/OrderAct.ts";

interface OrderPartsMainTableProps {
    orderPartsData: OrderPartsType[];
    handleRefetch: () => Promise<void>;
    handleRefetchCars: () => Promise<void>;
    token: string | null;
    carId: number | null;
    orderList: OrderActListType;
    actData: OrderActType;
}

const OrderPartsMainTable: React.FC<OrderPartsMainTableProps> = ({orderPartsData, handleRefetch, handleRefetchCars, token, carId, orderList, actData}) => {
    const [editCell, setEditCell] = useState<{ rowId: string | null, columnId: string | null }>({ rowId: null, columnId: null });
    const [newElementId, setNewElementId] = useState<number>(0);
    const [isNewElement, setIsNewElement] = useState(false);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const tableRef = useRef<HTMLTableElement>(null);
    const [wrongRow, setWrongRow] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [modal, setModal] = useState<boolean>(false);

    const initialNewElementState: OrderPartsType = {
        car_id: carId,
        cost_client: null,
        id: null,
        in_f: null,
        in_p: null,
        name: null,
        p_date: null,
        price: null,
        user_login: null,
        version: null,
        is_deleted: null,
    }

    const [formData, setFormData] = useState<OrderPartsType>(initialNewElementState);
    const [newData, setNewData] = useState<OrderPartsType>(initialNewElementState);
    const [initialRowData, setInitialRowData] = useState<OrderPartsType>(initialNewElementState);

    useEffect(() => {
        const maxId = orderPartsData.reduce((max, workPart) => {
            const id = Number(workPart.id);
            return id > max ? id : max;
        }, 0);
        setNewElementId(maxId+1);
    }, [orderPartsData]);
    
    const data: OrderPartsTableType[] = useMemo(()=>{
        const transformedData = orderPartsData.map(dataSample => ({
            ...dataSample,
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            p_date: dataSample.p_date === null ? null : dataSample.p_date?.substring(0, 10),
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            in_p: dataSample.in_p === null ? null : dataSample.in_p?.substring(0, 10),
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            in_f: dataSample.in_f === null ? null : dataSample.in_f?.substring(0, 10),
        }))
        transformedData.push({
            ...newData,
            id: newElementId,
        });
        transformedData.push(initialNewElementState);
        transformedData.push(initialNewElementState);
        return transformedData;
    }, [orderPartsData, newData, newElementId])

    const columns: Column<OrderPartsTableType>[] = useMemo(() => OrderPartsColumns, []);

    const handleInputChange = (inputValue: React.ChangeEvent<HTMLInputElement>, field: string): void => {
        let value: string | number | null = inputValue.target.value;

        if (value == ""){
            value = null;
        }

        setFormData(prevData => ({
            ...prevData,
            [field]: value
        }));

        if (isNewElement) {
            setNewData(prevData => ({
                ...prevData,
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

        if (isNewElement) {
            setNewData(prevCar => ({
                ...prevCar,
                [field]: value
            }));
        }
    };

    const handleSaveNewElement = async () => {
        const isDataEmpty = Object.keys(newData).every(key =>
            key==="id" || key==="car_id" || newData[key as keyof OrderPartsType] === null
        );
        if (!isDataEmpty && !isSaving){
            setIsSaving(true);
            await addNewOrderPart(newData, handleRefetch, token, setIsNewElement, setError,
                newElementId, setNewElementId, setNewData, setFormData, initialNewElementState, setIsSaving)
            await handleRefetch();
            await handleRefetchCars();
            setWrongRow(false);
            setEditCell({rowId: null, columnId: null});
            if (error) {
                alert(error);
            }
        }
    };

    const handleSaveEdit = async () => {
        if (JSON.stringify(formData) !== JSON.stringify(initialRowData)){
            await saveOrderPartData(formData, handleRefetch, token)
        }
        await handleRefetch();
        await handleRefetchCars();
    };

    const handleBlur = async () => {
        if(isNewElement){
            await handleSaveNewElement();
        } else {
            await handleSaveEdit();
        }
    };

    const handleCellClick = async (row: Row<OrderPartsTableType>, columnId: string,) => {
        if(isNewElement && row.original.id !== newElementId){
            await handleBlur();
        }
        if (editCell.rowId === row.id && editCell.columnId !== columnId){
            setInitialRowData(formData);
        } else if (editCell.rowId !== row.id){
            setFormData(row.original);
            setInitialRowData(row.original);
        }
        setEditCell({rowId: row.id, columnId: columnId});
        setIsNewElement(row.original.id === newElementId);
        if (row.original.id === null) {
            setWrongRow(true);
        } else {
            setWrongRow(false);
        }
        setTimeout(() => {
            inputRef.current?.focus();
        })
    };

    const handleCellTab = (row: Row<OrderPartsTableType>, columnId: string) => {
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
        rows,
        prepareRow,
        headerGroups
    } = useTable({data, columns});

    return (
        <section className="work-parts__main-table">
            <h1 className="work-parts__main-table__title">Акт осмотра: Детали для заказа</h1>
            <div className="table-container">
                <table ref={tableRef} className="work-parts__main-table__table" {...getTableProps()}>
                    <thead className="work-parts__main-table__thead">
                    {headerGroups.map((headerGroup) => {
                        const {key, ...restHeaderGroupProps} =
                            headerGroup.getHeaderGroupProps();
                        return (
                            <tr className="work-parts__main-table__columns" key={key} {...restHeaderGroupProps}>
                                {headerGroup.headers.map((column) => {
                                    const {key, ...restColumn} = column.getHeaderProps();
                                    return (
                                        <th className="work-parts__main-table__column-name" key={key} {...restColumn}>
                                            {column.render("Header") !== null && column.render("Header") !== undefined && (
                                                column.id === "is_deleted"
                                                    ? <img alt={"удалить"}
                                                           className={"work-parts__main-table__column-name__img"}
                                                           src={isDelete}/> :
                                                    Array.isArray(column.render("Header"))
                                                        ? (column.render("Header") as string[]).map((item: string, index: number) =>
                                                            <div key={index}>{item}</div>)
                                                        : column.render("Header")
                                            )}
                                        </th>
                                    );
                                })}
                            </tr>
                        );
                    })}
                    </thead>
                    <tbody className="work-parts__main-table__tbody" {...getTableBodyProps()}>
                    {rows.map((row, rowIndex) => {
                        prepareRow(row);
                        const {key, ...restRowProps} = row.getRowProps();
                        return (
                            <tr
                                className={`work-parts__main-table__values ${wrongRow && row.original.id === newElementId ? 'main-table__new-element' : ""}`}
                                key={key}
                                {...restRowProps}
                            >
                                {row.cells.map((cell, cellIndex) => {
                                    const {key, ...restCellProps} = cell.getCellProps();
                                    const isEditMode = (editCell.rowId === row.id && editCell.columnId === cell.column.id);
                                    return (
                                        <td
                                            className={`work-parts__main-table__value 
                                                ${["name"].includes(cell.column.id) ? "work-parts__main-table__value__literal" : ""}
                                                ${
                                                cell.column.id === "is_deleted"
                                                    ? "work-parts__main-table__value__img"
                                                    : ""
                                            }
                                            `}
                                            key={key}
                                            tabIndex={0}
                                            onClick={() => {
                                                if (
                                                    cell.column.id === "name" ||
                                                    cell.column.id === "price" ||
                                                    cell.column.id === "cost_client" ||
                                                    cell.column.id === "p_date" ||
                                                    cell.column.id === "in_p" ||
                                                    cell.column.id === "in_f" ||
                                                    cell.column.id === "is_deleted"
                                                ) {
                                                    void handleCellClick(row, cell.column.id);
                                                } else {
                                                    setEditCell({rowId: null, columnId: null});
                                                }
                                            }}
                                            onFocus={() => {
                                                handleCellTab(row, cell.column.id);
                                            }}
                                            onKeyDown={(event) => {
                                                handleTab(event, rowIndex, cellIndex);
                                            }}
                                            {...restCellProps}
                                        >
                                            {!isEditMode &&
                                                (["price", "cost_client",].includes(cell.column.id) ?
                                                    formatCurrency(cell.value as number)
                                                    : cell.column.id === "is_deleted"
                                                        ? null
                                                    : cell.render("Cell"))
                                            }
                                            {cell.column.id === "is_deleted" && row.original.id !== null && row.original.id !== undefined && row.original.id !== newElementId &&
                                                <img onClick={() => {
                                                    setModal(true)
                                                }} style={{height: "30px", width: "auto"}} src={DeleteIcon} alt="Delete"/>
                                            }
                                            {isEditMode && ["cost_client", "price",].includes(cell.column.id) &&
                                                <input
                                                    ref={inputRef}
                                                    value={formData[cell.column.id as keyof OrderPartsType] ?? ""}
                                                    onChange={(inputValue) => {
                                                        handleInputChangeNumeric(inputValue, cell.column.id);
                                                    }}
                                                    onBlur={() => {
                                                        if (!isNewElement && editCell.rowId === row.id) {
                                                            void handleBlur();
                                                        }
                                                    }}
                                                />
                                            }
                                            {isEditMode && ["in_p", "in_f", "p_date"].includes(cell.column.id) &&
                                                <input
                                                    ref={inputRef}
                                                    type={"date"}
                                                    value={formData[cell.column.id as keyof OrderPartsType] ?? ""}
                                                    onChange={(inputValue) => {
                                                        handleInputChangeNumeric(inputValue, cell.column.id);
                                                    }}
                                                    onBlur={() => {
                                                        if (!isNewElement && editCell.rowId === row.id) {
                                                            void handleBlur();
                                                        }
                                                    }}
                                                />
                                            }
                                            {isEditMode && ["name"].includes(cell.column.id) &&
                                                <input
                                                    ref={inputRef}
                                                    value={formData[cell.column.id as keyof OrderPartsType] ?? ""}
                                                    onChange={(inputValue) => {
                                                        handleInputChange(inputValue, cell.column.id);
                                                    }}
                                                    onBlur={() => {
                                                        if (!isNewElement && editCell.rowId === row.id) {
                                                            void handleBlur();
                                                        }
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
            <Modal
                open={modal}
                onCancel={() => {
                    setModal(false);
                    return undefined;
                }}
                footer={null}
            >
                <DeletePartModalComponent
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-expect-error
                    modalData={formData}
                    setModalDelete={setModal}
                    handleRefetch={handleRefetch}
                    token={token}
                />
            </Modal>
            <button
                className="work-parts__main-table__button"
                /* eslint-disable-next-line @typescript-eslint/no-misused-promises */
                onClick={async () => {
                    try {
                        await createActList(orderList, handleRefetch, token);
                        await createAct(actData, handleRefetch, token);
                    } catch (error) {
                        console.error("Ошибка при выполнении API-запросов:", error);
                    }
                }}
            >Создать заказ наряд
            </button>
        </section>
    );

}

export default OrderPartsMainTable;
