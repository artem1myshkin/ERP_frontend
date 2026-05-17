import {MainTableDataType} from "./MainTableValues.ts";

export interface MainTableColumnsType {
    Header: string[];
    accessor: keyof MainTableDataType;
}

const MainTableColumns: MainTableColumnsType[] = [
        {
        Header: ["ФИО сотрудника"],
        accessor: "name"
    },
    {
        Header: ["Начисление"],
        accessor: "totalSalary"
    },
    {
        Header: ["Выплачено"],
        accessor: "totalReceived"
    },
    {
        Header: ["Расчитываемо"],
        accessor: "dif"
    },
];

export default MainTableColumns;