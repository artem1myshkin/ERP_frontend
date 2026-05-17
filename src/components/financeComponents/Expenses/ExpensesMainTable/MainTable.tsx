import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Column, Row, useTable} from "react-table"
import "../../../../style/tableStyles/expenses-table.scss";
import {ExpensesType} from "../ExpensesData.ts";
import MainTableColumns from "./MainTableColumns.ts";
import {MainTableDataType} from "./MainTableValues.ts";
import {formatDate, formatCurrency} from "../../../../utilities/valuesFormating.ts";
import CarSelect from "../../../UI/CarSelect.tsx";
import {CarType} from "../../../microservises/CarType.ts";
import saveDataWithoutCar from "../ExpensesFunctions/SaveChangedExpense.tsx"
import saveData from "../ExpensesFunctions/SaveChangedData.tsx";
import addNewExpenseWithCar from "../ExpensesFunctions/addNewExpenseWithCar.tsx";
import addNewExpenseWithoutCar from "../ExpensesFunctions/AddNewExpenseWithoutCar.tsx";
import {getSubcategoryData} from "../ExpensesFunctions/GetSubcategoryList.tsx";
import {SubcategoryType} from "../SubcategoryType.ts";
import SubcategorySelect from "../../../UI/SubcategorySelect.tsx";
import isDelete from "../../../../img/icons/noun-delete-34719.svg";
import DeleteIcon from  "../../../../img/icons/noun-delete-7406704.svg";
import DeleteCarExpenseModalComponent from "../../../modalComponents/DeleteCarExpenseModal.tsx";
import DeleteExpenseModalComponent from "../../../modalComponents/DeleteExpenseModal.tsx";
import {Modal} from "antd";
import {getAllCarsIn} from "../../../listComponents/listFunctions/GetInCars.tsx";

interface MainTableProps {
    expensesData: ExpensesType[]
    handleRefetch: () => Promise<void>
    token: string | null
    costsType: string
}

const MainTable: React.FC<MainTableProps> = ({expensesData, handleRefetch, token, costsType}) => {
    const [editCell, setEditCell] = useState<{ rowId: string | null, columnId: string | null }>({ rowId: null, columnId: null });
    const [newElementId, setNewElementId] = useState<number>(0);
    const [isNewElement, setIsNewElement] = useState(false);
    const [isChangedCar, setIsChangedCar] = useState(false);
    const [cars, setCars] = useState<CarType[]>([]);
    const [subcategory, setSubcategory] = useState<SubcategoryType[]>([]);
    const lastRowRef = useRef<HTMLTableRowElement>(null);
    const tableRef = useRef<HTMLTableElement>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const selectRef = useRef<HTMLDivElement | null>(null);
    const [wrongRow, setWrongRow] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const currentTime = new Date().toLocaleTimeString('it-IT', { hour12: false });
    const [modal, setModal] = useState<boolean>(false);
    const [modalCar, setModalCar] = useState<boolean>(false);

    const initialNewExpenseState: ExpensesType = {
            table_type:  null,
            category: null,
            car_name: null,
            car_number: null,
            car_id: null,
            cost: null,
            expense_type: null,
            id: null,
            info: null,
            payment_date: null,
            receipt_date: null,
            full_name: null,
            version: null,
            timestamp: null,
            is_deleted: null,
    };

    const [formData, setFormData] = useState<ExpensesType>(initialNewExpenseState);
    const [newData, setNewData] = useState<ExpensesType>(initialNewExpenseState);
    const [initialRowData, setInitialRowData] = useState<ExpensesType>(initialNewExpenseState);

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
        const fetchSubcategory = async () => {
            try {
                const subcatData = await getSubcategoryData(token);
                setSubcategory(subcatData);
            } catch (error) {
                console.error('Не удалось получить данные о категориях:', error);
            }
        };
        void fetchSubcategory();
    }, [token]);

    useEffect(() => {
        const maxId = expensesData.reduce((max, expense) => {
            const id = Number(expense.id);
            return id > max ? id : max;
        }, 0);
        setNewElementId(maxId+1);
    }, [expensesData]);

    const data: MainTableDataType[] = useMemo(() => {
        const transFormedData = expensesData.map(expense => ({
            ...expense,
            cost: expense.cost === null ? null : Number(expense.cost),
            payment_date: expense.payment_date === null ? null : expense.payment_date.substring(0, 10),
            receipt_date: expense.receipt_date === null ? null : expense.receipt_date.substring(0, 10),
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            is_deleted: (expense.is_deleted === null || expense.is_deleted === 0 || expense.is_deleted === undefined) ? null : Number(expense.is_deleted),
        }));
        transFormedData.push({
            ...newData,
            id: newElementId,
        });
        for (let i = 0; i < 15; i++) {
            transFormedData.push(initialNewExpenseState);
        }
        return transFormedData;
    }, [newData, newElementId, expensesData]);

    const columns: Column<MainTableDataType>[] = useMemo(() => MainTableColumns, []);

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

    const handleCategoryChange = (inputValue: React.ChangeEvent<HTMLSelectElement>, field: string): void => {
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

    const handleCarSelectChange = (carId: number) => {
        setFormData(prevData => ({
            ...prevData,
            car_id: carId,
        }));

        if (isNewElement) {
            setNewData(prevData => ({
                ...prevData,
                car_id: carId
            }));
        } else {
            setIsChangedCar(true);
        }

        if (carId !== 0) {
            setNecessaryFieldEmpty(false);
        }
    };

    const handleSubcategorySelectChange = (subcategory: string) => {
        setFormData(prevData => ({
            ...prevData,
            expense_type: subcategory,
        }));

        if (isNewElement) {
            setNewData(prevData => ({
                ...prevData,
                expense_type: subcategory
            }));
        } else {
            setIsChangedCar(true);
        }

    };

    useEffect(() => {
        if (!isNewElement && isChangedCar) {
            void handleBlur();
            setEditCell({ rowId: null, columnId: null });
        }
    }, [formData.car_id, formData.expense_type]);

    const today = new Date();
    const todayYear = today.getFullYear();
    const todayMonth = String(today.getMonth()+1).padStart(2, '0');
    const todayDay = String(today.getDate()).padStart(2, '0');
    const formattedDate = `${todayYear.toString()}-${todayMonth.toString()}-${todayDay.toString()} ${currentTime}`;

    const handleSaveNewExpense = async () => {
       const isDataEmpty = Object.keys(newData).every(key =>
            key==="id" || newData[key as keyof ExpensesType] === null
        );
        if (!isDataEmpty && !isSaving) {
            newData.payment_date === null ? newData.payment_date = formattedDate : newData.payment_date = (newData.payment_date + " " + currentTime).substring(0, 19);
            newData.timestamp = formattedDate;
            newData.receipt_date === null ? newData.receipt_date = formattedDate : newData.receipt_date = (newData.receipt_date + " " + currentTime).substring(0, 19);

            setIsSaving(true);
            if(costsType == "withCar") {
                await addNewExpenseWithCar(newData, handleRefetch, token, setIsNewElement, setError,
                    newElementId, setNewElementId, setNewData, setFormData, initialNewExpenseState, setIsSaving);
            }else if (costsType == "withoutCar") {
                await addNewExpenseWithoutCar(newData, handleRefetch, token, setIsNewElement, setError,
                    newElementId, setNewElementId, setNewData, setFormData, initialNewExpenseState, setIsSaving);
            }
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
            if (formData.table_type === "costs") {
                await saveDataWithoutCar(formData, handleRefetch, token);
            }else if (formData.table_type === "car_costs"){
                await saveData(formData, handleRefetch, token);
            }
        }
        setIsChangedCar(false);
    };

    const handleBlur = async () => {
      if(isNewElement) {
          await handleSaveNewExpense();
      }  else {
          await handleSaveEdit();
      }
    };

    const handleCellClick = async (row: Row<MainTableDataType>, columnId: string, ) => {
        if(isNewElement && row.original.id !== newElementId){
            await handleBlur();
        }
        if (editCell.rowId === row.id && editCell.columnId !== columnId) {
            setInitialRowData(formData);
        } else if (editCell.rowId !== row.id){
            setFormData(row.original);
            setInitialRowData(row.original);
        }
        setEditCell({ rowId: row.id, columnId });
        setIsNewElement(row.original.id === newElementId || row.original.id === null);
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


    const [necessaryFieldEmpty, setNecessaryFieldEmpty] = useState<boolean>(false);

    useEffect(() => {
        setNewData(prevState => ({
            ...prevState,
            full_name: cars.find(car => car.id === prevState.car_id)?.name ?? null,
        }));
    }, [newData.car_id, cars]);


    useEffect(() => {
        if (isNewElement && (newData.car_id == 0 || newData.car_id === null) && costsType === "withCar"){
            setNecessaryFieldEmpty(true);
        } else {
            setNecessaryFieldEmpty(false);
        }
    }, [isNewElement, newData.car_id, costsType]);

    return (
        <section className="expenses__main-table">
            <div className="table-container">
                <table ref={tableRef} className="expenses__main-table__table" {...getTableProps()}>
                    <thead className="expenses__main-table__thead">
                    {headerGroups.map((headerGroup) => {
                        const {key, ...restHeaderGroupProps} =
                            headerGroup.getHeaderGroupProps();
                        return (
                            <tr className="expenses__main-table__columns" key={key} {...restHeaderGroupProps}>
                                {headerGroup.headers.map((column) => {
                                    const {key, ...restColumn} = column.getHeaderProps();
                                    return (
                                        <th className="expenses__main-table__column-name" key={key} {...restColumn}>
                                            {column.render("Header") !== null && column.render("Header") !== undefined && (
                                                column.id === "is_deleted"
                                                    ? <img alt={"удалить"} className={"expenses__main-table__column-name__img"} src={isDelete}/> :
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
                    <tbody className="expenses__main-table__tbody" {...getTableBodyProps()}>
                    {rows.map((row, rowIndex) => {
                        prepareRow(row);
                        const {key, ...restRowProps} = row.getRowProps();
                        const isLastRow = row.original.id === newElementId;
                        return (
                            <tr
                                className={`expenses__main-table__values ${wrongRow && row.original.id === newElementId ? 'main-table__new-element' : ""}`}
                                key={key}
                                {...restRowProps}
                                ref={isLastRow ? lastRowRef : null}
                            >
                                {row.cells.map((cell, cellIndex) => {
                                    const {key, ...restCellProps} = cell.getCellProps();
                                    const isEditMode = (editCell.rowId === row.id && editCell.columnId === cell.column.id);
                                    return (
                                        <td
                                            className={`expenses__main-table__value 
                                                ${
                                                ["is_deleted"].includes(cell.column.id)
                                                    ? "expenses__main-table__value__img"
                                                    : ""
                                                }
                                                ${row.original.id === newElementId && cell.column.id === "car_name" && necessaryFieldEmpty ? 'expenses__main-table__necessary-field' : ""}
                                                ${isEditMode && (cell.column.id === "expense_type" || cell.column.id === "car_name") ? "expenses__main-table__value__select" : ""}
                                                ${["category", "expense_type", "info", "car_name", "payment_date", "receipt_date"].includes(cell.column.id) ? "expenses__main-table__value__literal" : ""}
                                            `}
                                            key={key}
                                            tabIndex={0}
                                            onClick={() => {
                                                void handleCellClick(row, cell.column.id);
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
                                                    (["payment_date", "receipt_date"].includes(cell.column.id) ? formatDate(cell.value as string)
                                                        : ["cost"].includes(cell.column.id)
                                                        ? formatCurrency(cell.value as number)
                                                        : cell.column.id === "is_deleted"
                                                            ? null
                                                        : cell.render("Cell"))
                                            }
                                            {cell.column.id === "is_deleted" &&
                                                <img onClick={() => {
                                                    if (formData.table_type === "costs") {
                                                        setModal(true)
                                                    }else if (formData.table_type === "car_costs"){
                                                        setModalCar(true)
                                                    }
                                                }} style={{height: "20px", width: "auto"}} src={DeleteIcon} alt="Delete"/>
                                            }
                                            {isEditMode && ["cost"].includes(cell.column.id) &&
                                                    <input
                                                        ref={inputRef}
                                                        value={formData[cell.column.id as keyof ExpensesType] ?? ""}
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
                                            {isEditMode && ["payment_date", "receipt_date"].includes(cell.column.id) &&
                                                    <input
                                                        ref={inputRef}
                                                        type={"date"}
                                                        value={formData[cell.column.id as keyof ExpensesType] ?? ""}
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
                                            {isEditMode && ["category"].includes(cell.column.id) &&
                                                <select
                                                    value={formData.category ?? ""}
                                                    onChange={(inputValue) => {
                                                        handleCategoryChange(inputValue, "category");
                                                    }}
                                                    onBlur={() => {
                                                        if (!isNewElement && editCell.rowId === row.id) {
                                                                void handleBlur();
                                                        }
                                                    }}
                                                >
                                                    <option value="" disabled>Выберите категорию</option>
                                                    <option value="Запчасти">Запчасти</option>
                                                    <option value="Расходники">Расходники</option>
                                                    <option value="Маркетинг">Маркетинг</option>
                                                    <option value="Аренда">Аренда</option>
                                                    <option value="Налоги">Налоги</option>
                                                    <option value="Ремонт и оборудование">Ремонт и оборудование</option>
                                                </select>
                                            }
                                            {isEditMode && ["info",].includes(cell.column.id) &&
                                                <input
                                                    ref={inputRef}
                                                    value={formData[cell.column.id as keyof ExpensesType] ?? ""}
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
                                            {isEditMode && cell.column.id === "car_name" && ((isNewElement && costsType === "withCar") || row.original.table_type === "car_costs") &&
                                                        <CarSelect
                                                            token={token}
                                                            handleCarSelectChange={handleCarSelectChange}
                                                            initialCarId={row.original.car_id ?? newData.car_id}
                                                            options={cars.map(car => ({
                                                                value: car.id,
                                                                label: car.name
                                                            }))}
                                                            text={"Выберите машину"}
                                                            onClick={(event) => { event.stopPropagation(); }}
                                                        />
                                            }
                                            {isEditMode && cell.column.id === "expense_type" && (
                                                <SubcategorySelect
                                                    token={token}
                                                    handleSubcategorySelectChange={handleSubcategorySelectChange}
                                                    handleInputChange={handleInputChange}
                                                    initialId={row.original.expense_type ?? newData.expense_type}
                                                    options={subcategory.map(subcategory => ({
                                                        value: subcategory.subcategory,
                                                        label: subcategory.subcategory
                                                    }))}
                                                    onClick={(event) => { event.stopPropagation(); }}
                                                    onBlur={() => {
                                                            if (!isNewElement && editCell.rowId === row.id) {
                                                                void handleBlur();
                                                            }
                                                    }}
                                                    text={"Выберите подкатегорию либо введите новую"}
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
            <Modal
                open={modal}
                onCancel={() => {
                    setModal(false);
                    return undefined;
                }}
                footer={null}
            >
                <DeleteExpenseModalComponent
                    modalData={formData}
                    setModalDelete={setModal}
                    handleRefetch={handleRefetch}
                    token={token}
                />
            </Modal>
            <Modal
                open={modalCar}
                onCancel={() => {
                    setModalCar(false);
                    return undefined;
                }}
                footer={null}
            >
                <DeleteCarExpenseModalComponent
                    modalData={formData}
                    setModalDelete={setModalCar}
                    handleRefetch={handleRefetch}
                    token={token}
                />
            </Modal>
        </section>
    );
}

export default MainTable;
