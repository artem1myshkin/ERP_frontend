import {MainTableDataType} from "./MainTableValues.ts";

export interface MainTableColumnsType {
    Header: string[];
    accessor: keyof MainTableDataType;
}

const MainTableColumns: MainTableColumnsType[] = [
    {
        Header: ["Категория"],
        accessor: "category"
    },
    {
        Header: ["Подкатегория"],
        accessor: "expense_type"
    },
    {
        Header: ["Примечание"],
        accessor: "info"
    },
    {
        Header: ["Расходы"],
        accessor: "cost"
    },
    {
        Header: ["Машина"],
        accessor: "car_name"
    },
    {
        Header: ["Факт.Оплаты"],
        accessor: "payment_date"
    },
    {
        Header: ["Факт.Прибытие"],
        accessor: "receipt_date"
    },
    {
        Header: [],
        accessor: "is_deleted"
    },
];

export default MainTableColumns;