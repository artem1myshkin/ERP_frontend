import {MainGeneralTableDataType} from "./GeneralTableType.ts";

export interface MainGeneralTableColumnsType {
    Header: string[];
    accessor: keyof MainGeneralTableDataType;
}

const MainGeneralTableColumns: MainGeneralTableColumnsType[] = [
    {
        Header: ["Гос.номер", "Марка авто"],
        accessor: "name"
    },
    {
        Header: ["Владелец"],
        accessor: "contacts"
    },
    {
        Header: ["Телефон"],
        accessor: "client_name"
    },
    {
        Header: ["Примечание"],
        accessor: "info"
    },
    {
        Header: ["Цена с клиента"],
        accessor: "price"
    },
    {
        Header: ["Цена запчастей", "для клиента"],
        accessor: "details"
    },
    {
        Header: ["В т.ч.", "предоплата"],
        accessor: "prepayment"
    },
];

export default MainGeneralTableColumns;