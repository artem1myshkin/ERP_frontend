import {DailyMainTableType} from "./DailyCashMainValues.ts";

export interface DailyCashColumnsType {
    Header: string[];
    accessor: keyof DailyMainTableType;
}

export const DailyCashColumns: DailyCashColumnsType[] = [
    {
        Header: ["Дата"],
        accessor: "date"
    },
    {
        Header: ["Категория"],
        accessor: "cost_category"
    },
    {
        Header: ["Подкатегория"],
        accessor: "cost_sub_category"
    },
    {
        Header: ["Машина"],
        accessor: "carCost_car_name"
    },
    {
        Header: ["Расходы"],
        accessor: "cost_cost"
    },
    {
        Header: ["З/п"],
        accessor: "received_amount"
    },
    {
        Header: ["Машина"],
        accessor: "detail_name"
    },
    {
        Header: ["Запчасти"],
        accessor: "detail_cost"
    },
    {
        Header: ["Машина"],
        accessor: "car_name"
    },
    {
        Header: ["Доход по", " машине"],
        accessor: "car_income"
    },
    {
        Header: ["Предоплата по машине"],
        accessor: "car_income_prepayment"
    }
]

export default DailyCashColumns;
