import {GlobalCashRegisterGeneralType} from "./GlobalCashRegisterGeneralType.ts";
export interface GeneralListColumnsType {
    Header: string[];
    accessor: keyof GlobalCashRegisterGeneralType;
}

export const GlobalCashRegisterGeneralColumns: GeneralListColumnsType[] = [
    {
        Header: ["Приход"],
        accessor: "totalIncome",
    },
    {
        Header: ["Выплаченая ЗП"],
        accessor: "totalSalary",
    },
    {
        Header: ["Запчасти"],
        accessor: "totalDetails",
    },
    {
        Header: ["Расходы"],
        accessor: "totalCosts",
    },
    {
        Header: ["Остатки на счетах + сейф"],
        accessor: "safe",
    }
]