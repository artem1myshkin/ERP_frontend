import React, {useEffect, useMemo, useRef, useState} from "react";
import "../../../../style/orderListTables/workParts.scss";
import {WorkPartsMainTableType} from "./WorkPartsValues.ts";
import {WorkPartsType} from "../../WorkPartsType.ts";
import {Column, Row, useTable} from "react-table";
import isDelete from "../../../../img/icons/noun-delete-34719.svg";
import {formatCurrency} from "../../../../utilities/valuesFormating.ts";
import DeleteIcon from "../../../../img/icons/noun-delete-7406704.svg";
import addNewWorkPart from "../../Functions/addNewWorkPart.ts";
import saveDataWorkParts from "../../Functions/saveEditedWorkPart.ts";
import {Modal} from "antd";
import DeleteWorkPart from "../../../modalComponents/DeleteWorkPart.tsx";
import {OrderOutfitType} from "../../../listComponents/OrderOutfit.ts";
import createActOutfit from "../../../listComponents/listFunctions/CreateOrderOutfit.ts";
import {ServiceType} from "../../../infoAboutServiceStation/ServiceType.ts";

interface WorkPartsMainTableProps<T extends object> {
    workPartsData: WorkPartsType[];
    handleRefetch: () => Promise<void>;
    columns: Column<T>[];
    token: string | null;
    carId: number | null;
    tableType: string;
    formDataOutfit: OrderOutfitType;
    currTotalSalary: number;
    stoData: ServiceType;
}

const WorkPartsMainTable =  <T extends object>({workPartsData, handleRefetch, token, carId, columns, tableType, formDataOutfit, currTotalSalary, stoData}: WorkPartsMainTableProps<T>) => {
    const [editCell, setEditCell] = useState<{ rowId: string | null, columnId: string | null }>({ rowId: null, columnId: null });
    const [newElementId, setNewElementId] = useState<number>(0);
    const [isNewElement, setIsNewElement] = useState(false);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const tableRef = useRef<HTMLTableElement>(null);
    const [wrongRow, setWrongRow] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [modal, setModal] = useState<boolean>(false);

    const initialNewElementState: WorkPartsType = {
        id: null,
        version: null,
        car_id: carId,
        name: null,
        repair_work: null,
        repair_materials: null,
        paint_work: null,
        paint_costs: null,
        paint_materials: null,
        total_cost: null,
        work_type: null,
        repair_hours: null,
        installation_hours: null,
        RS_hours: null,
        paint_hours: null,
        is_deleted: null,
        is_total_edited: null,
        is_changed: null
    }

    const [formData, setFormData] = useState<WorkPartsType>(initialNewElementState);
    const [newData, setNewData] = useState<WorkPartsType>(initialNewElementState);
    const [initialRowData, setInitialRowData] = useState<WorkPartsType>(initialNewElementState);

    useEffect(() => {
        const maxId = workPartsData.reduce((max, workPart) => {
            const id = Number(workPart.id);
            return id > max ? id : max;
        }, 0);
        setNewElementId(maxId+1);
    }, [workPartsData]);

    const data: WorkPartsMainTableType[] = useMemo(() => {
        const transformedData = workPartsData.map(dataSample => ({
            ...dataSample,
            repair_materials: dataSample.repair_work === null ? null : Math.round(dataSample.repair_work * 0.6),
            paint_costs: dataSample.paint_work === null ? null : Math.round(dataSample.paint_work * 0.6),
            paint_materials: dataSample.paint_work === null ? null : Math.round(dataSample.paint_work * 1.1),
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            is_total_edited: dataSample.repair_work === null && dataSample.paint_work === null ?
                // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
                    null : (Math.round((dataSample.repair_work ?? 0) * 1.6) + Math.round((dataSample.paint_work ?? 0) * 2.7)),
            }
            ));
        if (tableType === "workParts"){
            transformedData.push({
                ...newData,
                id: newElementId,
            });
            transformedData.push(initialNewElementState);
            transformedData.push(initialNewElementState);
        }

        if (tableType === "workers") {
            transformedData.push({
                ...initialNewElementState,
                name: "Итого, нч",
                repair_hours: workPartsData.reduce((sum: number, item: WorkPartsType) => sum + Number(item.repair_hours), 0),
                installation_hours: workPartsData.reduce((sum: number, item: WorkPartsType) => sum + Number(item.installation_hours), 0),
                RS_hours: workPartsData.reduce((sum: number, item: WorkPartsType) => sum + Number(item.RS_hours), 0),
                paint_hours: workPartsData.reduce((sum: number, item: WorkPartsType) => sum + Number(item.paint_hours), 0),
                is_deleted: workPartsData.reduce((sum: number, item: WorkPartsType) => sum + Number(item.paint_hours) + Number(item.repair_hours) + Number(item.installation_hours) + Number(item.RS_hours), 0),
            });
            transformedData.push({
                ...initialNewElementState,
                name: "Итого, руб",
                repair_hours: workPartsData.reduce((sum: number, item: WorkPartsType) => sum + Number(item.repair_hours) * (stoData.hour_price ?? 0), 0),
                installation_hours: workPartsData.reduce((sum: number, item: WorkPartsType) => sum + Number(item.installation_hours) * (stoData.hour_price ?? 0), 0),
                RS_hours: workPartsData.reduce((sum: number, item: WorkPartsType) => sum + Number(item.RS_hours) * (stoData.hour_price ?? 0), 0),
                paint_hours: workPartsData.reduce((sum: number, item: WorkPartsType) => sum + Number(item.paint_hours) * (stoData.hour_price ?? 0), 0),
                is_deleted: workPartsData.reduce((sum: number, item: WorkPartsType) => sum +(Number(item.paint_hours)  + Number(item.repair_hours) + Number(item.installation_hours) + Number(item.RS_hours)) * (stoData.hour_price ?? 0), 0),
            });
        }
        return transformedData;
    }, [workPartsData, newData, newElementId]);

    const totalSalary = workPartsData.reduce((sum: number, item: WorkPartsType) => sum +(Number(item.paint_hours)  + Number(item.repair_hours) + Number(item.installation_hours) + Number(item.RS_hours)) * (stoData.hour_price ?? 0), 0);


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
        let value: string | number | null = inputValue.target.value.replace(/[^0-9.]/g, "");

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
            key==="id" || key==="car_id" || newData[key as keyof WorkPartsType] === null
        );

        const newDataTotal: WorkPartsType = {...newData, total_cost: newData.total_cost ?? (newData.repair_work === null && newData.paint_work === null ?
                // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
                null : (Math.round((newData.repair_work ?? 0) * 1.6) + Math.round((newData.paint_work ?? 0) * 2.7))),}

        if (!isDataEmpty && !isSaving){
            setIsSaving(true);
            await addNewWorkPart(newDataTotal, handleRefetch, token, setIsNewElement, setError,
                newElementId, setNewElementId, setNewData, setFormData, initialNewElementState, setIsSaving)
            await handleRefetch();
            setWrongRow(false);
            setEditCell({rowId: null, columnId: null});
            if (error) {
                alert(error);
            }
        }
    };

    const handleSaveEdit = async () => {
        if (JSON.stringify(formData) !== JSON.stringify(initialRowData)){
            //console.log("saving workpart", formData)
            const saveDataTotal: WorkPartsType =
                {...formData, total_cost: formData.is_changed == 0 ? (formData.repair_work === null && formData.paint_work === null ?
                    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
                    null : (Math.round((formData.repair_work ?? 0) * 1.6) + Math.round((formData.paint_work ?? 0) * 2.7))) : formData.total_cost,}
            await saveDataWorkParts(saveDataTotal, handleRefetch, token)
        }
        await handleRefetch();
    };

    const handleBlur = async () => {
        if(isNewElement){
            await handleSaveNewElement();
        } else {
            await handleSaveEdit();
        }
    };

    const handleCellClick = async (row: Row<WorkPartsMainTableType>, columnId: string,) => {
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

    const handleCellTab = (row: Row<WorkPartsMainTableType>, columnId: string) => {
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
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-expect-error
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
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
    } = useTable({data, columns});

    return (
        <section className="work-parts__main-table">
            {tableType == "workParts" &&
                <h1 className="work-parts__main-table__title">Акт осмотра: Детали в работу</h1>
            }
            {tableType == "workers" &&
                <h1 className="work-parts__main-table__title">Заказ-наряд: Рабочим</h1>
            }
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
                                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                // @ts-expect-error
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
                                                ${["name", "work_type"].includes(cell.column.id) ? "work-parts__main-table__value__literal" : ""}
                                                ${
                                                    cell.column.id === "is_deleted"
                                                    ? "work-parts__main-table__value__img"
                                                    : ""
                                                }
                                                ${
                                                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                                // @ts-expect-error
                                                row.original.id === null && tableType === "workers"
                                                    ? "work-parts__main-table__value__bold"
                                                    : ""
                                                }
                                                ${
                                                    (currTotalSalary != totalSalary) && cell.column.id === "is_deleted" && tableType === "workers" 
                                                        ? "work-parts__main-table__value__red"
                                                        : ""
                                                }
                                            `}
                                            key={key}
                                            tabIndex={0}
                                            onClick={() => {
                                                if (
                                                    cell.column.id === "name" ||
                                                    cell.column.id === "work_type" ||
                                                    cell.column.id === "total_cost" ||
                                                    cell.column.id === "repair_work" ||
                                                    cell.column.id === "paint_work" ||
                                                    cell.column.id === "repair_hours" ||
                                                    cell.column.id === "paint_hours" ||
                                                    cell.column.id === "RS_hours" ||
                                                    cell.column.id === "installation_hours"
                                                ) {
                                                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                                    // @ts-expect-error
                                                    void handleCellClick(row, cell.column.id);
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
                                            {!isEditMode &&
                                                (["repair_work", "repair_materials", "paint_work", "paint_costs", "paint_materials", "total_cost", "is_total_edited"].includes(cell.column.id)
                                                        ? formatCurrency(cell.value as number)
                                                        : cell.column.id === "is_deleted"
                                                            ? null
                                                        : cell.column.id === "installation_hours" && cell.value != null
                                                            ? Number(cell.value).toFixed(1)
                                                            : cell.render("Cell")
                                                )
                                            }
                                            {// eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                                // @ts-expect-error
                                                cell.column.id === "is_deleted" && row.original.id !== null && row.original.id !== undefined && row.original.id !== newElementId &&
                                                <img onClick={() => {
                                                    setModal(true)
                                                }} style={{height: "30px", width: "auto"}} src={DeleteIcon} alt="Delete"/>
                                            }
                                            {isEditMode && ["repair_work", "paint_work", "total_cost"].includes(cell.column.id) &&
                                                <input
                                                    ref={inputRef}
                                                    value={formData[cell.column.id as keyof WorkPartsType] ?? ""}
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
                                            {isEditMode && ["repair_hours", "installation_hours", "RS_hours", "paint_hours"].includes(cell.column.id) &&
                                                <input
                                                    ref={inputRef}
                                                    value={
                                                        cell.column.id === "installation_hours" && formData[cell.column.id as keyof WorkPartsType] != null
                                                            ? Number(formData[cell.column.id as keyof WorkPartsType]).toFixed(1)
                                                            : formData[cell.column.id as keyof WorkPartsType] ?? ""
                                                    }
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
                                            {isEditMode && ["name", "work_type"].includes(cell.column.id) &&
                                                <input
                                                    ref={inputRef}
                                                    value={formData[cell.column.id as keyof WorkPartsType] ?? ""}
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
                <DeleteWorkPart
                    modalData={formData}
                    setModalDelete={setModal}
                    handleRefetch={handleRefetch}
                    token={token}
                />
            </Modal>
            {tableType == "workers" &&
                <button
                    className="work-parts__main-table__button"
                    onClick={() => {
                        void createActOutfit(formDataOutfit, handleRefetch, token)
                    }}
                >Создать заказ-наряд для рабочих</button>
            }
        </section>
    );
};

export default WorkPartsMainTable;
