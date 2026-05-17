import {MainTableDataType} from "./MainTableValues.ts";

export interface MainTableColumnsType {
    Header: string[];
    accessor: keyof MainTableDataType;
}

const MainTableColumns: MainTableColumnsType[] = [
    {
        Header: ["Описание"],
        accessor: "salary_type"
    },
    {
        Header: ["Машина"],
        accessor: "car_name"
    },
    {
        Header: ["Дата"],
        accessor: "salary_date"
    },
    {
        Header: ["ФИО сотрудника"],
        accessor: "full_name"
    },
    {
        Header: ["Начисление"],
        accessor: "earned"
    },
    {
        Header: ["Выплачено"],
        accessor: "amount"
    },
    {
        Header: [],
        accessor: "is_deleted"
    },
];

export default MainTableColumns;