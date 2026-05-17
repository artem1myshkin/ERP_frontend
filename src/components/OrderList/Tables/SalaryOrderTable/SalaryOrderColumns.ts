import {SalaryOrderMainTableType} from "./SalaryOrderValues.ts";

export interface SalaryOrderMainTableColumnsType {
    Header: string[];
    accessor: keyof SalaryOrderMainTableType;
}

const SalaryOrderMainTableColumns: SalaryOrderMainTableColumnsType[] = [
    {
        Header: ["ФИО сотрудника"],
        accessor: "full_name"
    },
    {
        Header: ["Начисление"],
        accessor: "earned"
    },
];

export default SalaryOrderMainTableColumns;