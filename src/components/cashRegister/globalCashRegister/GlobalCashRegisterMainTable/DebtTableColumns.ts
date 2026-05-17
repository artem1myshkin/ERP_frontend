import {DebtTableValuesType} from "./DebtTableValues.ts";

export interface MainTableColumnsType {
    Header: string[];
    accessor: keyof DebtTableValuesType;
}

const MainTableColumns: MainTableColumnsType[] = [
    {
        Header: ["Гос.номер", "Марка авто"],
        accessor: "name"
    },
    {
        Header: ["Долг"],
        accessor: "price"
    },
    {
        Header: ["Тип оплаты"],
        accessor: "pay_type"
    },

];

export default MainTableColumns;