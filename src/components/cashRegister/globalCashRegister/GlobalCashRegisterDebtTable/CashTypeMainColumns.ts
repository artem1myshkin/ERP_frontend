import {MainTableDataType} from "./PayTypeMainValues.ts";

export interface MainTableCashColumnsType {
    Header: string[];
    accessor: keyof MainTableDataType;
}

const MainTableCashColumns: MainTableCashColumnsType[] = [
    {
        Header: ["Гос.номер", "Марка авто"],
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

];

export default MainTableCashColumns;