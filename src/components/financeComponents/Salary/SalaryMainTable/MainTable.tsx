import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Column, Row, useTable} from "react-table"
import "../../../../style/tableStyles/salary-table.scss"
import {SalaryType} from "../SalaryData.ts";
import MainTableColumns from "./MainTableColumns.ts";
import {MainTableDataType} from "./MainTableValues.ts";
import {CarType} from "../../../microservises/CarType.ts";
import {EmployeeType} from "../../../microservises/EmployeeType.ts";
import {getAllEmployees} from "../../../microservises/GetEmployeeList.tsx";
import {formatCurrency, formatDate} from "../../../../utilities/valuesFormating.ts";
import CarSelect from "../../../UI/CarSelect.tsx";
import saveData from "../SalaryFunctions/SaveChangedData.tsx";
import saveDataCar from "../SalaryFunctions/SaveChangedDataCar.tsx";
import saveDataPayout from "../SalaryFunctions/SaveChangedDataPayout.tsx";
import addNewSalary from "../SalaryFunctions/AddNewSalary.tsx";
import addNewSalaryCar from "../SalaryFunctions/AddNewSalaryCar.tsx";
import addNewPayout from "../SalaryFunctions/AddNewPayout.tsx";
import isDelete from "../../../../img/icons/noun-delete-34719.svg";
import DeleteIcon from  "../../../../img/icons/noun-delete-7406704.svg";
import DeleteSalaryModalComponent from "../../../modalComponents/DeleteSalaryModal.tsx";
import DeletePayoutModalComponent from "../../../modalComponents/DeletePayoutModal.tsx";
import {Modal} from "antd";
import {getAllCarsIn} from "../../../listComponents/listFunctions/GetInCars.tsx";

interface MainTableProps {
    salaryData: SalaryType[];
    handleRefetch: () => Promise<void>;
    token: string | null;
    isFinance: string;
}

const MainTable: React.FC<MainTableProps> = ({salaryData, handleRefetch, token, isFinance}) => {
    const [editCell, setEditCell] = useState<{ rowId: string | null, columnId: string | null }>({ rowId: null, columnId: null });
    const [newElementId, setNewElementId] = useState<number>(0);
    const [isNewElement, setIsNewElement] = useState(false);
    const [isChangedCar, setIsChangedCar] = useState(false);
    const [isChangedEmployee, setIsChangedEmployee] = useState(false);
    const [cars, setCars] = useState<CarType[]>([]);
    const [employees, setEmployees] = useState<EmployeeType[]>([]);
    const lastRowRef = useRef<HTMLTableRowElement>(null);
    const tableRef = useRef<HTMLTableElement>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const selectRef = useRef<HTMLDivElement | null>(null);
    const [wrongRow, setWrongRow] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const currentTime = new Date().toLocaleTimeString('it-IT', { hour12: false });
    const [modal, setModal] = useState<boolean>(false);
    const [modalPayout, setModalPayout] = useState<boolean>(false);

    const initialNewElementState: SalaryType = {
            id: null,
            version: null,
            table_type:  null,
            salary_type: null,
            car_id: null,
            salary_date: null,
            employee_id: null,
            full_name: null,
            earned: null,
            car_name: null,
            car_number: null,
            amount: null,
            received_type: null,
            timestamp: null,
            is_deleted: null,
    }

    const [formData, setFormData] = useState<SalaryType>(initialNewElementState);
    const [newData, setNewData] = useState<SalaryType>(initialNewElementState);
    const [initialRowData, setInitialRowData] = useState<SalaryType>(initialNewElementState);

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

    const fetchEmployees = async () => {
            try {
                const employeesData = await getAllEmployees(token);
                setEmployees(employeesData);
            } catch (error) {
                console.error('Не удалось получить данные о рабочих:', error);
            }
        };
        void fetchCars();
        void fetchEmployees();
    }, [token]);

    useEffect(() => {
        const maxId = salaryData.reduce((max, salary) => {
            const id = Number(salary.id);
            return id > max ? id : max;
        }, 0);
        setNewElementId(maxId + 1);
    }, [salaryData]);

    const data: MainTableDataType[] = useMemo(() => {
        const transformedData = salaryData.map(salary => ({
            ...salary,
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            salary_date: salary.salary_date === null || salary.salary_date === undefined ? null : salary.salary_date.substring(0, 10),
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            is_deleted: (salary.is_deleted === null || salary.is_deleted === 0 || salary.is_deleted === undefined) ? null : Number(salary.is_deleted),
        }));
        transformedData.push({
            ...newData,
            id: newElementId,
        });
        for (let i = 0; i < 15; i++){
            transformedData.push(initialNewElementState);
        }
        return transformedData;
    }, [newData, newElementId, salaryData]);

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
            setNewData(prevState => ({
                ...prevState,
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
            setNewData(prevState => ({
                ...prevState,
                car_id: carId
            }));
        } else {
            setIsChangedCar(true);
        }

        if (carId !== 0) {
            setNecessaryFieldEmpty(false);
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

    const handleEmployeeSelectChange = (employeeId: number) => {
        setFormData(prevData => ({
            ...prevData,
            employee_id: employeeId,
        }));

        if (isNewElement) {
            setNewData(prevState => ({
                ...prevState,
                employee_id: employeeId
            }));
        } else {
            setIsChangedEmployee(true);
        }

        if (employeeId !== 0) {
            setNecessaryFieldEmpty(false);
        }
    };

    const handleSelectChange = (inputValue: React.ChangeEvent<HTMLSelectElement>): void => {
        const selected = String(inputValue.target.value);
        setFormData((prevData) => ({
            ...prevData,
            received_type: selected
        }));
    };

    useEffect(() => {
        if (!isNewElement && (isChangedCar || isChangedEmployee)) {
            void handleBlur();
            setEditCell({ rowId: null, columnId: null });
        }
    }, [formData.car_id, formData.employee_id]);

    const today = new Date();
    const todayYear = today.getFullYear();
    const todayMonth = String(today.getMonth()+1).padStart(2, '0');
    const todayDay = String(today.getDate()).padStart(2, '0');
    const formattedDate = `${todayYear.toString()}-${todayMonth.toString()}-${todayDay.toString()} ${currentTime}`;

    const handleSaveNewElement = async () => {
        const isDataEmpty = Object.keys(newData).every(key =>
            key==="id" || newData[key as keyof SalaryType] === null
        );
        if (!isDataEmpty && !isSaving) {
            newData.salary_date === null ? newData.salary_date = formattedDate : newData.salary_date = (newData.salary_date + " " + currentTime).substring(0, 19);
            newData.timestamp = formattedDate;
            setIsSaving(true);
            if (isFinance == "salary") {
                await addNewSalary(newData, handleRefetch, token, setIsNewElement, setError,
                    newElementId, setNewElementId, setNewData, setFormData, initialNewElementState, setIsSaving);
            } else if (isFinance == "salaryCar") {
                await addNewSalaryCar(newData, handleRefetch, token, setIsNewElement, setError,
                    newElementId, setNewElementId, setNewData, setFormData, initialNewElementState, setIsSaving);
            } else if (isFinance == "payout") {
                await addNewPayout(newData, handleRefetch, token, setIsNewElement, setError,
                    newElementId, setNewElementId, setNewData, setFormData, initialNewElementState, setIsSaving);
            }
            await handleRefetch();
            setWrongRow(false);
            setEditCell({rowId: null, columnId: null});
            if (error) {
                alert(error);
            }
        }
    }

    const handleSaveEdit = async () => {
        if (JSON.stringify(formData) !== JSON.stringify(initialRowData)) {
            if (formData.table_type === "salary") {
                await saveData(formData, handleRefetch, token);
            } else if (formData.table_type === "salary_cars") {
                await saveDataCar(formData, handleRefetch, token);
            } else if (formData.table_type === "received"){
                await saveDataPayout(formData, handleRefetch, token);
            }
        }
    }

    const handleBlur = async () => {
        if (isNewElement) {
                await handleSaveNewElement();
        } else {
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
            car_name: cars.find(car => car.id === prevState.car_id)?.name ?? null,
        }));
    }, [newData.car_id]);

    useEffect(() => {
        setNewData(prevState => ({
            ...prevState,
            full_name: employees.find(employee => employee.id === prevState.employee_id)?.full_name ?? null,
        }));
    }, [newData.employee_id]);

    useEffect(() => {
        if (isNewElement && (newData.employee_id == 0 || newData.employee_id === null) ||
            ((isFinance === "salaryCar") && (newData.car_id == 0 || newData.car_id === null))){
            setNecessaryFieldEmpty(true);
        } else {
            setNecessaryFieldEmpty(false);
        }
        console.log(necessaryFieldEmpty);
    }, [isNewElement, newData, isFinance]);


    return (
        <section className="salary__main-table">
            <div className="table-container">
                <table ref={tableRef} className="salary__main-table__table" {...getTableProps()}>
                    <thead className="salary__main-table__thead">
                    {headerGroups.map((headerGroup) => {
                        const {key, ...restHeaderGroupProps} =
                            headerGroup.getHeaderGroupProps();
                        return (
                            <tr className="salary__main-table__columns" key={key} {...restHeaderGroupProps}>
                                {headerGroup.headers.map((column) => {
                                    const {key, ...restColumn} = column.getHeaderProps();
                                    return (
                                        <th className="salary__main-table__column-name" key={key} {...restColumn}>
                                            {column.render("Header") !== null && column.render("Header") !== undefined && (
                                                column.id === "is_deleted"
                                                    ? <img alt={"удалить"} className={"salary__main-table__column-name__img"} src={isDelete}/> :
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
                    <tbody className="salary__main-table__tbody" {...getTableBodyProps()}>
                    {rows.map((row, rowIndex) => {
                        prepareRow(row);
                        const {key, ...restRowProps} = row.getRowProps();
                        const isLastRow = row.original.id === newElementId;
                        return (
                            <tr
                                className={`salary__main-table__values ${wrongRow && row.original.id === newElementId ? 'salary__main-table__new-element' : ""}`}
                                key={key}
                                {...restRowProps}
                                ref={isLastRow ? lastRowRef : null}
                            >
                                {row.cells.map((cell, cellIndex) => {
                                    const {key, ...restCellProps} = cell.getCellProps();
                                    const isEditMode = (editCell.rowId === row.id && editCell.columnId === cell.column.id);
                                    return (

                                        <td
                                            className={`salary__main-table__value 
                                                ${row.original.id === newElementId && cell.column.id === "car_name" && 
                                                    isFinance === "salaryCar" && necessaryFieldEmpty ? 'salary__main-table__necessary-field' : ""}
                                                ${
                                                ["is_deleted"].includes(cell.column.id)
                                                    ? "salary__main-table__value__img"
                                                    : ""
                                                }
                                                ${row.original.id === newElementId && cell.column.id === "full_name" && necessaryFieldEmpty ? 'salary__main-table__necessary-field' : ""}
                                                ${isEditMode && (cell.column.id === "full_name" || cell.column.id === "car_name") ? "salary__main-table__value__select" : ""}
                                                ${["salary_type", "car_name", "full_name", "salary_date"].includes(cell.column.id) ? "salary__main-table__value__literal" : ""}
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
                                                    (["salary_date"].includes(cell.column.id) ? formatDate(cell.value as string)
                                                        : ["earned", "amount"].includes(cell.column.id)
                                                        ? formatCurrency(cell.value as number)
                                                        : cell.column.id === "is_deleted"
                                                            ? null
                                                        : cell.render("Cell"))
                                            }
                                            {cell.column.id === "is_deleted" &&
                                                <img onClick={() => {
                                                    if (formData.table_type === "salary" || formData.table_type === "salary_cars") {
                                                        setModal(true)
                                                    }else if (formData.table_type === "received"){
                                                        setModalPayout(true)
                                                    }
                                                }} style={{height: "20px", width: "auto"}} src={DeleteIcon} alt="Delete"/>
                                            }
                                            {isEditMode && ["earned", "amount"].includes(cell.column.id) &&
                                                    <input
                                                        ref={inputRef}
                                                        value={formData[cell.column.id as keyof SalaryType] ?? ""}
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
                                            {isEditMode && ["salary_date"].includes(cell.column.id) &&
                                                    <input
                                                        ref={inputRef}
                                                        type={"date"}
                                                        value={formData[cell.column.id as keyof SalaryType] ?? ""}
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
                                            {isEditMode && ["salary_type"].includes(cell.column.id) &&
                                                    <input
                                                        ref={inputRef}
                                                        value={formData[cell.column.id as keyof SalaryType] ??  ""}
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
                                            {isEditMode && cell.column.id === "car_name" && (row.original.table_type === "salary_cars" || (isNewElement && isFinance ==="salaryCar")) &&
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
                                            {isEditMode && cell.column.id === "car_name" && (row.original.table_type === "received" || (isNewElement && isFinance === "received")) &&
                                                <select
                                                    value={formData.received_type ?? ""}
                                                    onChange={(inputValue) => {
                                                        handleSelectChange(inputValue);
                                                    }}
                                                >
                                                    <option value="" disabled>Выберите способ оплаты</option>
                                                    <option value="нал">нал</option>
                                                    <option value="безнал">безнал</option>
                                                    <option value="долг">долг</option>
                                                </select>
                                            }
                                            {isEditMode && cell.column.id === "full_name" &&
                                                <CarSelect
                                                    token={token}
                                                    handleCarSelectChange={handleEmployeeSelectChange}
                                                    initialCarId={row.original.employee_id ?? newData.employee_id}
                                                    options={employees.map(employee => ({
                                                        value: employee.id,
                                                                label: employee.full_name
                                                            }))}
                                                    text={"Выберите сотрудника"}
                                                            onClick={(event) => { event.stopPropagation(); }}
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
                <DeleteSalaryModalComponent
                    modalData={formData}
                    setModalDelete={setModal}
                    handleRefetch={handleRefetch}
                    token={token}
                />
            </Modal>
            <Modal
                open={modalPayout}
                onCancel={() => {
                    setModalPayout(false);
                    return undefined;
                }}
                footer={null}
            >
                <DeletePayoutModalComponent
                    modalData={formData}
                    setModalDelete={setModalPayout}
                    handleRefetch={handleRefetch}
                    token={token}
                />
            </Modal>
        </section>
    );
}

export default MainTable;
