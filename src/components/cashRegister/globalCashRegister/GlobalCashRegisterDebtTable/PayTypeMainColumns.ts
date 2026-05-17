import {MainTableDataType} from "./PayTypeMainValues.ts";

export interface MainTableColumnsType {
    Header: string[];
    accessor: keyof MainTableDataType;
}

const MainTableColumns: MainTableColumnsType[] = [
    {
        Header: ["Гос.номер", "Марка авто"],
        accessor: "name"
    },
        {
        Header: ["Тип оплаты"],
        accessor: "pay_type"
    },

];

export default MainTableColumns;