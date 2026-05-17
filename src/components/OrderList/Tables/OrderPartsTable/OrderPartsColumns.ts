import {OrderPartsTableType} from "./OrderPartsValues.ts";

export interface MainTableColumnsType {
    Header: string[];
    accessor: keyof OrderPartsTableType;
}

const MainTableColumns: MainTableColumnsType[] = [
    {
        Header: ["Деталь"],
        accessor: "name"
    },
    {
        Header: ["Цена детали"],
        accessor: "cost_client"
    },
    {
        Header: [],
        accessor: "is_deleted"
    },
];

export default MainTableColumns;