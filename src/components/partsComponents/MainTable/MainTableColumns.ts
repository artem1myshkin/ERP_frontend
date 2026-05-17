import {MainTableDataType} from "./MainTableValues.ts";

export interface MainTableColumnsType {
    Header: string[];
    accessor: keyof MainTableDataType;
}

const MainTableColumns: MainTableColumnsType[] = [
    {
        Header: ["Наименование з/ч"],
        accessor: "name"
    },
    {
        Header: ["Вход цена з/ч"],
        accessor: "price"
    },
    {
        Header: ["Машина"],
        accessor: "car_name"
    },
    {
        Header: ["Для клиента"],
        accessor: "cost_client"
    },
    {
        Header: ["Оплачено"],
        accessor: "p_date"
    },
    {
        Header: ["План срок"],
        accessor: "in_p"
    },
    {
        Header: ["Факт срок"],
        accessor: "in_f"
    },
    {
        Header: [],
        accessor: "is_deleted"
    },
];

export default MainTableColumns;