import React, {useMemo, useState, useEffect, useRef, SetStateAction} from 'react';
import {Column, useTable, Row} from "react-table"
import "../../../style/listStyles/main__table.scss";
import {ListType} from "../ListData.ts";
import MainTableColumns from "./MainTableColumns.ts";
import {MainTableDataType} from "./MainTableValues.ts";
import saveData from "../listFunctions/SaveChangedData.tsx";
import addNewCar from "../listFunctions/AddNewAuto.tsx";
import {isDateMoreThanOneDayAhead} from "../../../utilities/dateComparing.ts";
import {Modal} from "antd";
import ReleaseAutoModalComponent from "../../modalComponents/ReleaseAutoModalComponent.tsx";
import isDelete from "../../../img/icons/noun-delete-34719.svg";
import DeleteIcon from  "../../../img/icons/noun-delete-7406704.svg";
import OrderIcon from "../../../img/icons/order-icon.svg"
import DeleteAutoModalComponent from "../../modalComponents/DeleteAutoModal.tsx";
import SetPrepaymentTypeModalComponent from "../../modalComponents/PrepaymentTypeModal.tsx";
import { useNavigate } from 'react-router-dom';



interface MainTableProps {
    listData: ListType[];
    handleRefetch: () => Promise<void>;
    token: string | null;
    showTable: string;
    setSelectedCar: React.Dispatch<SetStateAction<ListType>>;
}

const PART_STATUS_WITHOUT_HIGHLIGHT = new Set(["Не требуется", "Все приехало"]);
const PART_STATUS_NEEDS_ORDER = new Set(["Надо заказать!", "Надо что-то?!"]);
const ARRIVAL_DATE_PATTERN = /(\d{2})\.(\d{2})\.(\d{4})$/;

const MainTable: React.FC<MainTableProps> = ({listData, handleRefetch, token, showTable, setSelectedCar}) => {
    const [editCell, setEditCell] = useState<{rowId: string | null, columnId: string | null}>({rowId: null, columnId: null});
    const [newCarId, setNewCarId] = useState<number>(0);
    const [isNewCar, setIsNewCar] = useState(false);
    const tableRef = useRef<HTMLTableElement>(null);
    const lastRowRef = useRef<HTMLTableRowElement>(null);
    const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
    const [error, setError] = useState<string | null>(null);
    const [secondInput, setSecondInput] = useState<boolean>(false);
    const [wrongRow, setWrongRow] = useState<boolean>(false);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [modal, setModal] = useState<boolean>(false);
    const [modalDelete, setModalDelete] = useState<boolean>(false);
    const [modalPrepayment, setModalPrepayment] = useState<boolean>(false);
    const [isPaytype, setIsPayType] = useState<string>("");

    const navigate = useNavigate();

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
    const [modalData, setModalData] = useState<ListType>(initialNewCarState);
    const [formData, setFormData] = useState<ListType>(initialNewCarState);
    const [newCar, setNewCar] = useState<ListType>(initialNewCarState);
    const [initialRowData, setInitialRowData] = useState<ListType>(initialNewCarState);

    useEffect(() => {
        const maxId = listData.reduce((max, car) => {
            const id = Number(car.id);
            return id > max ? id : max;
        }, 0);
        setNewCarId(maxId + 1);
    }, [listData]);

    const data: MainTableDataType[] = useMemo(() => {
        const transformedData = listData.map(list => ({
            ...list,
            price: list.price === null ? null : Number(list.price),
            prepayment: list.prepayment === null ? null : Number(list.prepayment),
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            is_deleted: (list.is_deleted === 0 || list.is_deleted === null || list.is_deleted === undefined) ? null : Number(list.is_deleted),
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            in_plan: list.in_plan === null ? null : list.in_plan?.substring(0, 10),
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            in_fact: list.in_fact === null ? null : list.in_fact?.substring(0, 10),
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            out_fact: list.out_fact === null ? null : list.out_fact?.substring(0, 10),
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            out_plan: list.out_plan && typeof list.out_plan === 'string'
                ? list.out_plan.substring(0, 10)
                : typeof list.out_plan === 'number'
                    ? String(list.out_plan).substring(0, 10)
                    : null,
            full_in: list.in_fact === null ? (list.full_in === null || list.full_in == " " || list.full_in == "" ? null : list.full_in.substring(0, 10) + " (п)")
                // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
                : list.in_fact?.substring(0, 10) + " (ф)",
            full_out: list.out_fact === null ? (list.full_out === null || list.full_out == " " || list.full_out == "" ? null : list.full_out.substring(0, 10) + " (п)")
                // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
                : list.out_fact?.substring(0, 10) + " (ф)",
        }));

        const withOutFact = transformedData.filter(row => row.out_fact !== null);
        const withoutOutFact = transformedData.filter(row => row.out_fact === null);

        const result = [
        ...withOutFact, // Сначала те, у которых out_fact !== null
        ...withoutOutFact, // Потом те, у которых out_fact === null
        ];

        result.push({
                ...newCar,
                id: newCarId,
                details: null,
                detail: true,
            });
        for (let i= 0; i < 15; i++){
            result.push(initialNewCarState);
        }
        return result;
    }, [listData, newCar, newCarId]);

    const duplicatePhoneRows = useMemo(() => {
        const seen = new Map<string, number>();
        const duplicates = new Set<number>();

        data.forEach((row, index) => {
            if (row.client_name?.trim()) {
                const clientName = row.client_name.trim();

                if (seen.has(clientName)) {
                    duplicates.add(index);
                } else {
                    seen.set(clientName, index);
                }
            }
        });

        return duplicates;
    }, [data]);

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    const columns: Column<MainTableDataType>[] = useMemo(() => MainTableColumns, []);

    const handleInputChange = (inputValue: React.ChangeEvent<HTMLInputElement>, field: string): void => {
        let value: string | number | null = inputValue.target.value;

        if (value === "") {
            value = null;
        }

        // Проверка на корректность даты
        if (field === "out_fact" && value !== null) {
            const selectedDate = new Date(value);
            selectedDate.setHours(0, 0, 0, 0);
            const today = new Date();
            today.setHours(0, 0, 0, 0); // Убираем время из текущей даты

            if (selectedDate > today) {
                alert('Некорректная дата выезда.');
                return; // Не обновляем состояние, если дата некорректна
            }
        }

        setFormData(prevData => ({
            ...prevData,
            [field]: value
        }));

        if (isNewCar) {
            setNewCar(prevCar => ({
                ...prevCar,
                [field]: value
            }));
        }

        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        if (field === "out_fact" && value !== null && value !== undefined) {
            setIsPayType("release");
        }
    };

    const handleInputChangeLiteral = (inputValue: React.ChangeEvent<HTMLInputElement>, field: string): void => {
        let value: string | number | null = inputValue.target.value.replace(/[^a-zA-Zа-яА-ЯёЁ\s]/g, "");

        if (value == ""){
            value = null;
        }

        setFormData(prevData => ({
            ...prevData,
            [field]: value
        }));

        if (isNewCar) {
            setNewCar(prevCar => ({
                ...prevCar,
                [field]: value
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

        if (isNewCar) {
            setNewCar(prevCar => ({
                ...prevCar,
                [field]: value
            }));
        }

        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        if (field == "prepayment" && value !== null && value !== undefined && Number(value) !== 0) {
            setIsPayType("prepayment");
        }
    };

    const handleCheckBoxChange = (inputValue: React.ChangeEvent<HTMLInputElement>, field: string): void => {
        const value: boolean | null = !inputValue.target.checked;

        console.log("checkbox", value, formData.detail);

        setFormData(prevData => ({
            ...prevData,
            [field]: value
        }));

        console.log("checkbox2", value, formData.detail);

        if (isNewCar) {
            setNewCar(prevCar => ({
                ...prevCar,
                [field]: value
            }));
        }
    };


    const handleSaveNewCar = async () => {
        const isCarDataEmpty = Object.keys(newCar).every(key =>
            key === "id" || key === "full_name" ||   newCar[key as keyof ListType] === null
        );

        if (!isCarDataEmpty && !isSaving) {
            setIsSaving(true);
            await addNewCar(newCar, handleRefetch, token, setIsNewCar, setError,
                newCarId, setNewCarId, setNewCar, setFormData, initialNewCarState, setIsSaving);
            await handleRefetch();
            setWrongRow(false);
            setEditCell({ rowId: null, columnId: null });
            if(error){
                alert(error);
            }
        }
    };

    const handleSaveEdit = async () => {
        if (JSON.stringify(formData) !== JSON.stringify(initialRowData)) {
            console.log("saving", formData)
            await saveData(formData, handleRefetch, token);
        }
    };

    const handleBlur = async () => {
        if (isNewCar) {
            await handleSaveNewCar();
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        } else if (isPaytype === "release" && formData.out_fact !== null && formData.out_fact !== undefined) {
            setModalData({...formData});
            setEditCell({ rowId: null, columnId: null });
            setModal(true);
        } else if (isPaytype === "prepayment" && formData.prepayment !== null && formData.prepayment !== 0) {
            setModalData({...formData});
            setEditCell({ rowId: null, columnId: null });
            setModalPrepayment(true);
        } else {
                await handleSaveEdit();
            }
        setIsPayType("");
    };

const handleCellClick = async (row: Row<MainTableDataType>, columnId: string) => {
    if (isNewCar && row.original.id !== newCarId) {
        await handleBlur();
    }
    if (editCell.rowId === row.id && editCell.columnId !== columnId) {
        setInitialRowData(formData);
    } else if (editCell.rowId !== row.id){
        setFormData(row.original);
        setInitialRowData(row.original);
    }
    setEditCell({ rowId: row.id, columnId });
    setIsNewCar(row.original.id === newCarId || row.original.id === null);
    if (row.original.id === null) {
        setWrongRow(true);
    } else {
        setWrongRow(false);
    }
    setTimeout(() => {
        if (inputRefs.current[columnId]) {
            inputRefs.current[columnId]?.focus();
        }
    }, 0);
};


    const handleCellTab = (row: Row<MainTableDataType>, columnId: string) => {
        void handleCellClick(row, columnId);
        setTimeout(() => {
            if (columnId == "full_in" && !secondInput){
                    inputRefs.current.in_plan?.focus();
                    setSecondInput(true);
                } else if (columnId == "full_in" && secondInput){
                    inputRefs.current.in_fact?.focus();
                    setSecondInput(false);
            } else if (columnId == "full_out" && !secondInput){
                    inputRefs.current.out_plan?.focus();
                    setSecondInput(true);
                } else if (columnId == "full_out" && secondInput){
                    inputRefs.current.out_fact?.focus();
                    setSecondInput(false);
                } else if (columnId == "full_name" && !secondInput){
                    inputRefs.current.client_name?.focus();
                    setSecondInput(true);
                    } else if (columnId == "full_name" && secondInput){
                    inputRefs.current.contacts?.focus();
                    setSecondInput(false);
            }

        }, 0);
    };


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

            if (nextIndex >= 0 && nextIndex < cells.length && !secondInput) {
                const nextCell = cells[nextIndex];

                // Установка фокуса на следующую ячейку
                nextCell.focus();

                // Установка фокуса и вызов handleCellTab
                const nextRowIndex = Math.floor(nextIndex / columns.length);
                const nextCellIndex = nextIndex % columns.length;
                const row = rows[nextRowIndex];
                const columnId = columns[nextCellIndex]?.id;

                if (columnId) {
                    handleCellTab(row, columnId);
                }
            } else if (nextIndex >= 0 && nextIndex < cells.length && secondInput){
                cells[currentCellIndex].focus();
                const curColumnId = columns[currentCellIndex]?.id
                if (curColumnId){
                    handleCellTab(rows[currentCellIndex], curColumnId);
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

    useEffect(() => {
        setNewCar( prevState => ({
            ...prevState,
            full_in: prevState.in_fact ?? prevState.in_plan,
        }))
    }, [newCar.in_plan, newCar.in_fact]);

    useEffect(() => {
        setNewCar( prevState => ({
            ...prevState,
            full_out: prevState.out_fact ?? prevState.out_plan,

        }))
    }, [newCar.out_plan, newCar.out_fact]);

    useEffect(() => {
        setNewCar( prevState => ({
            ...prevState,
            full_name: (prevState.client_name ?? "") + " " + (prevState.contacts ?? ""),

        }))
    }, [newCar.client_name, newCar.contacts]);

    const formatCurrency = (value: number | null): string => {
        return value === null || value == 0 ? " " : (value)?.toLocaleString('ru-RU', {
            maximumFractionDigits: 0,
        });
    };

    const getCellFormatClass = (row: MainTableDataType, columnId: string, rowIndex: number): string => {
        if (columnId === "full_name" && duplicatePhoneRows.has(rowIndex)) {
            return "list__main-table__duplicate-phone";
        }

        if (columnId === "price" && (row.prepayment ?? 0) < (row.price ?? 0)) {
            return "list__main-table__need-pay";
        }

        if (columnId === "full_out" && row.in_fact !== null && row.out_plan === null && row.out_fact === null) {
            return "list__main-table__noout";
        }

        if (columnId === "full_out" && row.out_fact === null && isDateMoreThanOneDayAhead(row.out_plan)) {
            return "list__main-table__late";
        }

        if (columnId === "prepayment" && row.out_fact !== null) {
            return "list__main-table__prepayment";
        }

        if (columnId === "name" && row.in_fact !== null && row.out_fact === null) {
            return "list__main-table__carname";
        }

        return "";
    };

    const getStatusCellClass = (row: MainTableDataType): string => {
        const status = row.status?.trim();

        if (!status || PART_STATUS_WITHOUT_HIGHLIGHT.has(status)) {
            return "";
        }

        if (PART_STATUS_NEEDS_ORDER.has(status)) {
            return row.prepayment !== null
                ? "list__main-table__status-red"
                : "list__main-table__status-palegreen";
        }

        const arrivalDateMatch = status.match(ARRIVAL_DATE_PATTERN);
        if (arrivalDateMatch) {
            const [, day, month, year] = arrivalDateMatch;
            const isoDate = `${year}-${month}-${day}`;
            return isDateMoreThanOneDayAhead(isoDate)
                ? "list__main-table__status-red"
                : "list__main-table__status-palegreen";
        }

        return "";
    };

    const {
        getTableProps,
        getTableBodyProps,
        rows,
        prepareRow,
        headerGroups
    } = useTable({ data, columns});

    useEffect(() => {
        if (lastRowRef.current) {
            console.log("eeeeeeeeeeeeee")
            setTimeout(() => {
                lastRowRef.current?.scrollIntoView({
                    block: 'center',
                    inline: 'nearest',
                    behavior: 'instant',
                });
            }, 0);
        }
    }, []);

    /*
    const today = new Date();
    const todayYear = today.getFullYear();
    const todayMonth = String(today.getMonth()+1).padStart(2, '0');
    const todayDay = String(today.getDate()).padStart(2, '0');
    const formattedDate = `${todayYear.toString()}-${todayMonth.toString()}-${todayDay.toString()}`;

    const isLate (date: string) = {

    }
     */

    return (
        <section className="list__main-table">
            <div className="table-container">
                <table className="list__main-table__table" {...getTableProps()} ref={tableRef}>
                    <thead className={showTable === "hide" ? 'list__main-table__thead' : 'list__main-table__thead__shown'}>
                        {headerGroups.map((headerGroup) => {
                            const { key, ...restHeaderGroupProps } =
                                headerGroup.getHeaderGroupProps();
                            return (
                                <tr className="list__main-table__columns" key={key} {...restHeaderGroupProps}>
                                    {headerGroup.headers.map((column) => {
                                        const { key, ...restColumn } = column.getHeaderProps();
                                        return (
                                            <th className="list__main-table__column-name" key={key} {...restColumn}>
                                                {column.render("Header") !== null && column.render("Header") !== undefined && (
                                                    column.id === "is_deleted"
                                                        ? <img alt={"удалить"} className={"list__main-table__column-name__img"} src={isDelete}/> :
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
                    <tbody className="list__main-table__tbody" {...getTableBodyProps()}>
                        {rows.map((row, rowIndex) => {
                            prepareRow(row);
                            const { key, ...restRowProps } = row.getRowProps();

                            const isLastRow = row.original.id === newCarId;

                            return (
                                <tr
                                    className={`list__main-table__values ${row.original.id === newCarId && wrongRow ? "list__main-table__new-car" : ""}
                                                ${row.original.out_fact !== null ? "list__main-table__released" : ""}`}
                                    key={key}
                                    {...restRowProps}
                                    ref={isLastRow ? lastRowRef : null}
                                >
                                    {row.cells.map((cell, cellIndex) => {
                                        const {key, ...restCellProps} = cell.getCellProps();
                                        const isEditMode = editCell.rowId === row.id && editCell.columnId === cell.column.id;
                                        const hasTwoInputs =
                                            cell.column.id === "full_name" ||
                                            cell.column.id === "full_in" ||
                                            cell.column.id === "full_out";
                                        const cellClass = isEditMode ? (hasTwoInputs ? "double-input" : "single-input") : "";
                                        const formatClass = getCellFormatClass(row.original, cell.column.id, rowIndex);
                                        const statusCellClass = cell.column.id === "status" ? getStatusCellClass(row.original) : "";

                                        return (
                                            <td
                                                className={`list__main-table__value ${cellClass} ${
                                                  ["price", "prepayment", "details", "clientDetail", "costs", "materials", "paint", "employeeSalary", "is_deleted", "dbr", "employeePay", "profit"].includes(cell.column.id) 
                                                    ? "list__main-table__value__money" 
                                                    : ""
                                                } ${
                                                  ["name", "contacts"].includes(cell.column.id) 
                                                    ? `list__main-table__value__important ${cellClass}` 
                                                    : ""
                                                }
                                                ${
                                                    ["id", "is_deleted"].includes(cell.column.id)
                                                        ? "list__main-table__value__img"
                                                        : ""
                                                }
                                                ${formatClass}
                                                ${statusCellClass}
                                                `}
                                                key={key}
                                                tabIndex={0}
                                                onClick={() => {
                                                    //setSecondInput(false);
                                                    if (cell.column.id === "id" && row.original.id !== newCarId) {
                                                        setSelectedCar(row.original);
                                                        navigate("/order-list");
                                                    } else if (
                                                        cell.column.id === "name" ||
                                                        cell.column.id === "contacts" ||
                                                        cell.column.id === "full_in" ||
                                                        cell.column.id === "full_out" ||
                                                        cell.column.id === "info" ||
                                                        cell.column.id === "price" ||
                                                        cell.column.id === "prepayment" ||
                                                        (cell.column.id === "status" && row.original.detailStatus == 1) ||
                                                        cell.column.id === "full_name" ||
                                                        cell.column.id === "is_deleted" ||
                                                        cell.column.id === "paint"
                                                    ) {
                                                        void handleCellClick(row, cell.column.id);
                                                    } else {
                                                        setEditCell({rowId: null, columnId: null});
                                                    }
                                                }}
                                                onFocus={() => {
                                                    if (cell.column.id === "name" || cell.column.id === "contacts" || cell.column.id === "full_in" || cell.column.id === "full_out"
                                                        || cell.column.id === "info" || cell.column.id === "price" || cell.column.id === "prepayment" || cell.column.id === "status" ||
                                                        cell.column.id === "status" || cell.column.id === "full_name") {
                                                        handleCellTab(row, cell.column.id);
                                                    }
                                                }}
                                                onKeyDown={(event) => {
                                                    handleTab(event, rowIndex, cellIndex);
                                                }}
                                                {...restCellProps}
                                            >

                                                {!isEditMode && (
                                                    ["price", "prepayment", "details", "clientDetail", "costs", "materials", "paint", "employeeSalary"].includes(cell.column.id)
                                                        ? formatCurrency(cell.value as number)
                                                        : cell.column.id === "is_deleted"
                                                            ? null
                                                        : cell.column.id === "id" && row.original.id !== null && row.original.id !== undefined && row.original.id !== newCarId ?
                                                            <img className={"table-icon"} src={OrderIcon} alt="Order"/>
                                                            : cell.column.id === "id" && row.original.id == newCarId
                                                                ? null
                                                                : cell.render("Cell")
                                                )}
                                                {isEditMode && cell.column.id === "full_in" && (
                                                    <div
                                                        onBlur={() => {
                                                            if (!isNewCar && editCell.rowId === row.id) {
                                                                void handleBlur();
                                                            }
                                                        }}
                                                    >
                                                        <input
                                                            ref={(el) => inputRefs.current.in_plan = el}
                                                            type={"date"}
                                                            value={formData.in_plan ?? ""}
                                                            onChange={(inputValue) => {
                                                                handleInputChange(inputValue, "in_plan");
                                                            }}
                                                        />
                                                        <input
                                                            ref={(el) => inputRefs.current.in_fact = el}
                                                            type={"date"}
                                                            value={formData.in_fact ?? ""}
                                                            onChange={(inputValue) => {
                                                                handleInputChange(inputValue, "in_fact");
                                                            }}
                                                        />
                                                    </div>
                                                )}

                                                {isEditMode && cell.column.id === "full_out" && (
                                                    <div
                                                        onBlur={() => {
                                                            if (!isNewCar && editCell.rowId === row.id) {
                                                                void handleBlur();
                                                            }
                                                        }
                                                        }
                                                    >
                                                        <input
                                                            ref={(el) => inputRefs.current.out_plan = el}
                                                            value={formData.out_plan ?? ""}
                                                            readOnly={true}
                                                        />
                                                        <input
                                                            ref={(el) => inputRefs.current.out_fact = el}
                                                            type={"date"}
                                                            value={formData.out_fact ?? ""}
                                                            onChange={(inputValue) => {
                                                                handleInputChange(inputValue, "out_fact");
                                                            }}
                                                        />
                                                    </div>
                                                )}

                                                {cell.column.id === "is_deleted" && row.original.id !== null && row.original.id !== undefined && row.original.id !== newCarId &&
                                                        <img onClick={() => {
                                                            setModalData(formData);
                                                            setModalDelete(true);
                                                        }} className={"table-icon"} src={DeleteIcon} alt="Delete"/>
                                                }

                                                {isEditMode && cell.column.id === "full_name" && (
                                                    <div
                                                        onBlur={() => {
                                                            if (!isNewCar && editCell.rowId === row.id) {
                                                                void handleBlur();
                                                            }
                                                        }
                                                        }
                                                    >
                                                        <input
                                                            ref={(el) => inputRefs.current.client_name = el}
                                                            value={formData.client_name ?? ""}
                                                            placeholder={"Номер Телефона"}
                                                            onChange={(inputValue) => {
                                                                handleInputChangeNumeric(inputValue, "client_name");
                                                            }}
                                                        />
                                                        <input
                                                            ref={(el) => inputRefs.current.contacts = el}
                                                            placeholder={"ФИО"}
                                                            value={formData.contacts ?? ""}
                                                            onChange={(inputValue) => {
                                                                handleInputChangeLiteral(inputValue, "contacts");
                                                            }}
                                                        />
                                                    </div>
                                                )}

                                                {isEditMode &&
                                                    ["name", "info"].includes(cell.column.id) && (
                                                        <input
                                                            ref={(el) => inputRefs.current[cell.column.id] = el}
                                                            value={(formData[cell.column.id as keyof ListType] ?? "").toString()}
                                                            onChange={(inputValue) => {
                                                                handleInputChange(inputValue, cell.column.id);
                                                            }}
                                                            onBlur={() => {
                                                                if (!isNewCar && editCell.rowId === row.id) {
                                                                    void handleBlur();
                                                                }
                                                            }
                                                            }
                                                        />
                                                    )}

                                                {isEditMode &&
                                                    ["prepayment", "price", "paint"].includes(cell.column.id) && (
                                                        <input
                                                            ref={(el) => inputRefs.current[cell.column.id] = el}
                                                            value={formData[cell.column.id as keyof ListType] === null ? ""
                                                                : Number(formData[cell.column.id as keyof ListType])}
                                                            onChange={(inputValue) => {
                                                                handleInputChangeNumeric(inputValue, cell.column.id);
                                                            }}
                                                            onBlur={() => {
                                                                if (!isNewCar && editCell.rowId === row.id) {
                                                                    void handleBlur();
                                                                }
                                                            }
                                                            }
                                                        />
                                                    )}
                                                {isEditMode && row.original.detailStatus == 1 &&
                                                    ["status"].includes(cell.column.id) && (
                                                        <label style={{ display: 'flex', alignItems: 'center' }}>
                                                            <input
                                                                ref={(el) => inputRefs.current[cell.column.id] = el}
                                                                type="checkbox"
                                                                className="custom-checkbox"
                                                                checked={!formData.detail}
                                                                onChange={(inputValue) => {
                                                                    handleCheckBoxChange(inputValue, "detail");
                                                                }}
                                                                onBlur={() => {
                                                                    if (!isNewCar && editCell.rowId === row.id) {
                                                                        void handleBlur();
                                                                    }
                                                                }}
                                                            />
                                                            <span style={{ marginLeft: '8px' }}>Не</span>
                                                        </label>
                                                    )}
                                            </td>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

                <Modal
                    open={modal}
                    onCancel={() => {
                        setModal(false);
                        return undefined;
                    }}
                    footer={null}
                >
                    <ReleaseAutoModalComponent
                        modalData={modalData}
                        setModalRelease={setModal}
                        handleRefetch={handleRefetch}
                        token={token}
                    />
                </Modal>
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
                <Modal
                    open={modalDelete}
                    onCancel={() => {
                        setModalDelete(false);
                        return undefined;
                    }}
                    footer={null}
                >
                    <DeleteAutoModalComponent
                        modalData={formData}
                        setModalDelete={setModalDelete}
                        handleRefetch={handleRefetch}
                        token={token}
                    />
                </Modal>
            </div>
        </section>
    );
}

export default MainTable;
