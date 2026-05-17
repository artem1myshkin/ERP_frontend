import {MainTableDataType} from "./MainTableValue.ts";

export interface MainTableColumnsType {
    Header: string[];
    accessor: keyof MainTableDataType;
}

const MainTableColumns: MainTableColumnsType[] = [
    {
        Header: ["Номер"],
        accessor: "id"
    },
    {
        Header: ["Показатель эффективности"],
        accessor: "efficiency"
    },
    {
        Header: ["Вес показателя"],
        accessor: "weight"
    },
    {
        Header: ["План"],
        accessor: "plan"
    },
    {
        Header: ["Факт"],
        accessor: "fact"
    },
    {
        Header: ["% по показателю"],
        accessor: "percent"
    },
    {
        Header: ["Примичание"],
        accessor: "notion"
    },
];

export default MainTableColumns;