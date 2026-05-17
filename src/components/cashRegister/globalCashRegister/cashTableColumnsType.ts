import {CashTableType} from "./cashTableType.ts";

export interface CashTableColumnsType {
    Header: string[];
    accessor: keyof CashTableType;
}

const CashTableColumns: CashTableColumnsType[] = [
    {
        Header: ["Марка авто", "/Сотрудник"],
        accessor: "name"
    },
    {
        Header: ["Оплата"],
        accessor: "price"
    },
    {
        Header: ["Предоплата"],
        accessor: "prepayment"
    },
    {
        Header: ["Описание"],
        accessor: "info"
    },
    {
        Header: ["Дата"],
        accessor: "date"
    },
];

export default CashTableColumns