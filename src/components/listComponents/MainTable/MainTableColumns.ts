import {MainTableDataType} from "./MainTableValues.ts";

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
        Header: ["Телефон", "Ф.И.О."],
        accessor: "full_name"
    },
    {
        Header: ["Заказ", "наряд"],
        accessor: "id"
    },
    {
        Header: ["Заезд", "план/факт"],
        accessor: "full_in"
    },
    {
        Header: ["Выезд", "план/факт"],
        accessor: "full_out"
    },
    {
        Header: ["Примечания"],
        accessor: "info"
    },
    {
        Header: ["Цена", "работ"],
        accessor: "price"
    },
    {
        Header: ["З/ч"],
        accessor: "details"
    },
    {
        Header: ["З/ч статус"],
        accessor: "status"
    },
    {
        Header: ["В т.ч.", "предоплата"],
        accessor: "prepayment"
    },
    {
        Header: ["З/ч, расх", "и прочее"],
        accessor: "costs"
    },
    {
        Header: ["Материалы"],
        accessor: "materials"
    },
    {
        Header: ["Краска"],
        accessor: "paint"
    },
    {
        Header: ["З/п", "рабочих"],
        accessor: "employeeSalary"
    },
    {
        Header: ["DBR %"],
        accessor: "dbr"
    },
    {
        Header: ["Оплата", "труда %"],
        accessor: "employeePay"
    },
    {
        Header: ["Чистая", "прибыль"],
        accessor: "profit"
    },
    {
        Header: [],
        accessor: "is_deleted"
    },
];

export default MainTableColumns;