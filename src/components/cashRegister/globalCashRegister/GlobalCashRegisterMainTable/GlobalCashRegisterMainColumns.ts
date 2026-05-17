import {
    GlobalCashRegisterMainDebtsAndInsurancesValues,
    GlobalCashRegisterSelectedCarInfoValues
} from "./GlobalCashRegisterMainValues.ts";

interface GeneralMainTableCashRegisterDebtsAndInsurancesColumnsType{
    Header: string[];
    accessor: keyof GlobalCashRegisterMainDebtsAndInsurancesValues;
}

interface GeneralMainTableCashRegisterSelectedCarInfoColumnsType{
    Header: string[];
    accessor: keyof GlobalCashRegisterSelectedCarInfoValues;
}

export const GlobalCashRegisterDebtsAndInsurancesColumns: GeneralMainTableCashRegisterDebtsAndInsurancesColumnsType[] = [
    {
        Header: ["Марка автомобиля"],
        accessor: "car_name"
    },
    {
        Header: ["Номер автомобиля"],
        accessor: "car_number"
    },
    {
        Header: ["Долг"],
        accessor: "debt"
    }
]

export const GeneralMainTableCashRegisterSelectedCarInfoColumns: GeneralMainTableCashRegisterSelectedCarInfoColumnsType[] = [
    {
        Header: ["Машина"],
        accessor: "auto"
    },
    {
        Header: ["Сумма с клиента"],
        accessor: "price"
    },
    {
        Header: ["З/п рабочих"],
        accessor: "salary"
    },
    {
        Header: ["Запчасти"],
        accessor: "spareParts"
    },
    {
        Header: ["Элем в окраску"],
        accessor: "coloring"
    },
    {
        Header: ["Итого расх"],
        accessor: "expenses"
    },
    {
        Header: ["Приб брутто"],
        accessor: "brutto"
    },
    {
        Header: ["% рент"],
        accessor: "rent"
    },
    {
        Header: ["Коэфф зп"],
        accessor: "salaryRatio"
    }
]