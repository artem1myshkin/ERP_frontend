import {WorkPartsMainTableType} from "./WorkPartsValues.ts";

export interface WorkPartsColumnsType {
    Header: string[];
    accessor: keyof WorkPartsMainTableType;
}

const WorkPartsColumns: WorkPartsColumnsType[] = [
    {
        Header: ["Деталь"],
        accessor: "name",
    },
    {
        Header: ["Описание", "работ"],
        accessor: "work_type",
    },
    {
        Header: ["Ремонт", "Работа"],
        accessor: "repair_work",
    },
    {
        Header: ["Ремонт", "Материалы"],
        accessor: "repair_materials",
    },
    {
        Header: ["Окраска", "Работа"],
        accessor: "paint_work",
    },
    {
        Header: ["Окраска", "Стоимость краски"],
        accessor: "paint_costs",
    },
    {
        Header: ["Окраска", "Материалы", "(грунт, лак, тд)"],
        accessor: "paint_materials",
    },
    {
        Header: ["ИТОГО"],
        accessor: "is_total_edited",
    },
    {
        Header: ["ИТОГО со скидкой"],
        accessor: "total_cost",
    },
    {
        Header: [],
        accessor: "is_deleted",
    }
];

export default WorkPartsColumns;