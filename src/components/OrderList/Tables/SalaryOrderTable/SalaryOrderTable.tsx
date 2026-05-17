import React, {SetStateAction, useEffect, useMemo, useRef, useState} from "react";
import "../../../../style/orderListTables/workParts.scss";
import {Column, Row, useTable} from "react-table";
import SalaryOrderMainTableColumns from "./SalaryOrderColumns.ts";
import {SalaryOrderMainTableType} from "./SalaryOrderValues.ts";
import {SalaryOrderType} from "../../SalaryOrderType.ts";
import {formatCurrency} from "../../../../utilities/valuesFormating.ts";
import {EmployeeType} from "../../../microservises/EmployeeType.ts";
import {getAllEmployees} from "../../../microservises/GetEmployeeList.tsx";
import addNewSalaryCar from "../../../financeComponents/Salary/SalaryFunctions/AddNewSalaryCar.tsx";
import saveDataCar from "../../../financeComponents/Salary/SalaryFunctions/SaveChangedDataCar.tsx";
import CarSelect from "../../../UI/CarSelect.tsx";


interface SalaryOrderTableProps {
    salaryOrderData: SalaryOrderType[];
    handleRefetch: () => Promise<void>;
    token: string | null;
    carId: number | null;
    carName: string | null;
    setCurrSalaryTotal: React.Dispatch<SetStateAction<number>>;
}

const SalaryOrderMainTable: React.FC<SalaryOrderTableProps> = ({salaryOrderData, handleRefetch, token, carId, carName, setCurrSalaryTotal})=>{
    const [editCell, setEditCell] = useState<{ rowId: string | null, columnId: string | null }>({ rowId: null, columnId: null });
    const [newElementId, setNewElementId] = useState<number>(0);
    const [isNewElement, setIsNewElement] = useState(false);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const tableRef = useRef<HTMLTableElement>(null);
    const [wrongRow, setWrongRow] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [employees, setEmployees] = useState<EmployeeType[]>([]);
    const [isChangedEmployee, setIsChangedEmployee] = useState(false);
    const [necessaryFieldEmpty, setNecessaryFieldEmpty] = useState<boolean>(false);

    const initialNewElementState: SalaryOrderType = {
        id: null,
        version: null,
        table_type:  "salary_cars",
        salary_type: null,
        car_id: carId,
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

    const [formData, setFormData] = useState<SalaryOrderType>(initialNewElementState);
    const [newData, setNewData] = useState<SalaryOrderType>(initialNewElementState);
    const [initialRowData, setInitialRowData] = useState<SalaryOrderType>(initialNewElementState);

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const employeesData = await getAllEmployees(token);
                setEmployees(employeesData);
            } catch (error) {
                console.error('Не удалось получить данные о рабочих:', error);
            }
        };
        void fetchEmployees();
    }, [token]);

    useEffect(() => {
        const maxId = salaryOrderData.reduce((max, salary) => {
            const id = Number(salary.id);
            return id > max ? id : max;
        }, 0);
        setNewElementId(maxId + 1);
    }, [salaryOrderData]);

    const data: SalaryOrderMainTableType[] = useMemo(() => {
        const transformedData = salaryOrderData.map((item) => ({
            ...item,
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            salary_date: item.salary_date === null ? null : item.salary_date?.substring(0, 10),
            table_type: item.table_type === "salary_cars" ? null : "salary_cars",
        }))
        transformedData.push({
            ...newData,
            id: newElementId,
        });
        transformedData.push(initialNewElementState);
        transformedData.push(initialNewElementState);
        return transformedData
    }, [salaryOrderData, newData, newElementId]);

    const columns: Column<SalaryOrderMainTableType>[] = useMemo(() => SalaryOrderMainTableColumns, []);

    useEffect(() => {
        const currSalary = (salaryOrderData.reduce((sum: number, item: SalaryOrderType) => sum + (Number(item.earned)), 0))
        setCurrSalaryTotal(currSalary)
    }, [salaryOrderData]);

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

    useEffect(() => {
        if (!isNewElement && (isChangedEmployee)) {
            void handleBlur();
            setEditCell({ rowId: null, columnId: null });
        }
    }, [formData.employee_id]);

    const currentTime = new Date().toLocaleTimeString('it-IT', { hour12: false });
    const today = new Date();
    const todayYear = today.getFullYear();
    const todayMonth = String(today.getMonth()+1).padStart(2, '0');
    const todayDay = String(today.getDate()).padStart(2, '0');
    const formattedDate = `${todayYear.toString()}-${todayMonth.toString()}-${todayDay.toString()} ${currentTime}`;

    const handleSaveNewElement = async () => {
        const isDataEmpty = Object.keys(newData).every(key =>
            key==="id" || key==="car_id" || key==="table_type" || newData[key as keyof SalaryOrderType] === null
        );
        if (!isDataEmpty && !isSaving){
            newData.salary_date === null ? newData.salary_date = formattedDate : newData.salary_date = (newData.salary_date + " " + currentTime).substring(0, 19);
            setIsSaving(true);
            await addNewSalaryCar(newData, handleRefetch, token, setIsNewElement, setError,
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
            await saveDataCar(formData, handleRefetch, token)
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

    const handleCellClick = async (row: Row<SalaryOrderMainTableType>, columnId: string,) => {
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

    const handleCellTab = (row: Row<SalaryOrderMainTableType>, columnId: string) => {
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

    useEffect(() => {
        setNewData(prevState => ({
            ...prevState,
            full_name: employees.find(employee => employee.id === prevState.employee_id)?.full_name ?? null,
        }));
    }, [newData.employee_id]);

    useEffect(() => {
        if (isNewElement && (newData.employee_id == 0 || newData.employee_id === null)){
            setNecessaryFieldEmpty(true);
        }
        console.log(necessaryFieldEmpty);
    }, [isNewElement, newData]);

    return (
        <section className="work-parts__main-table">
            <h1 className="work-parts__main-table__title">ЗП по машине {carName}</h1>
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
                                            {column.render("Header") !== null && column.render("Header") !== undefined &&
                                                    Array.isArray(column.render("Header"))
                                                        ? (column.render("Header") as string[]).map((item: string, index: number) =>
                                                            <div key={index}>{item}</div>)
                                                        : column.render("Header")
                                            }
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
                                                ${["full_name", "salary_type"].includes(cell.column.id) ? "work-parts__main-table__value__literal" : ""}
                                                ${
                                                cell.column.id === "is_deleted"
                                                    ? "work-parts__main-table__value__img"
                                                    : ""
                                                }
                                                ${isEditMode && (cell.column.id === "full_name") ? "work-parts__main-table__value__select" : ""}
                                                ${isNewElement && row.original.id === newElementId && cell.column.id === "full_name" && necessaryFieldEmpty ? 'work-parts__main-table__necessary-field' : ""}
                                                `}
                                            key={key}
                                            tabIndex={0}
                                            onClick={() => {
                                                if (
                                                    cell.column.id === "salary_type" ||
                                                    cell.column.id === "salary_date" ||
                                                    cell.column.id === "full_name" ||
                                                    cell.column.id === "earned" ||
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
                                                (["earned"].includes(cell.column.id)
                                                    ? formatCurrency(cell.value as number)
                                                    : cell.render("Cell"))
                                            }
                                            {isEditMode && ["salary_date"].includes(cell.column.id) &&
                                                <input
                                                    ref={inputRef}
                                                    type={"date"}
                                                    value={formData[cell.column.id as keyof SalaryOrderType] ?? ""}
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
                                                    value={formData[cell.column.id as keyof SalaryOrderType] ?? ""}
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
                                            {isEditMode && ["earned",].includes(cell.column.id) &&
                                                <input
                                                    ref={inputRef}
                                                    value={formData[cell.column.id as keyof SalaryOrderType] ?? ""}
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
        </section>
    );

}

export default SalaryOrderMainTable;