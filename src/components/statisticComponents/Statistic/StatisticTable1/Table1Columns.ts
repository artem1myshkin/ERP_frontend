import {Table1DataType} from "./Table1Values.ts";

export interface MainTableColumnsType {
    Header: string[];
    accessor: keyof Table1DataType;
}

const MainTableColumns: MainTableColumnsType[] = [
        {
            Header: ["Показатель"],
            accessor: "row_value"
        },
        {
            Header: ["Январь"],
            accessor: "january"
        },
        {
            Header: ["Февраль"],
            accessor: "february"
        },
        {
            Header: ["Март"],
            accessor: "march"
        },
        {
            Header: ["Апрель"],
            accessor: "april"
        },
        {
            Header: ["Май"],
            accessor: "mai"
        },
        {
            Header: ["Июнь"],
            accessor: "june"
        },
        {
            Header: ["Июль"],
            accessor: "july"
        },
        {
            Header: ["Август"],
            accessor: "august"
        },
        {
            Header: ["Сентябрь"],
            accessor: "sep"
        },
        {
            Header: ["Октябрь"],
            accessor: "oct"
        },
        {
            Header: ["Ноябрь"],
            accessor: "november"
        },
        {
            Header: ["Декабрь"],
            accessor: "december"
        }
]



export default MainTableColumns;