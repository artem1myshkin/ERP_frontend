import {GeneralListDataType} from "./GeneralListDataType.ts";

export interface GeneralListColumnsType {
    Header: string[];
    accessor: keyof GeneralListDataType;
}

const GeneralListColumns: GeneralListColumnsType[] = [
    {
        Header: ["Машин"],
        accessor: "autoCount"
    },
    {
        Header: ["Стоимость машин", "в ремонте"],
        accessor: "price"
    },
    {
        Header: ["В т.ч.", "предоплата"],
        accessor: "prepayment"
    },
    {
        Header: ["Материалы"],
        accessor: "materials"
    },
    {
        Header: ["Краска"],
        accessor: "dye"
    },
    {
        Header: ["З/п рабочих"],
        accessor: "salary"
    },
    {
        Header: ["Сдано"],
        accessor: "delivered"
    },
];

export default GeneralListColumns;