import {WorkPartsMainTableType} from "../WorkPartsTable/WorkPartsValues.ts";

export interface WorkPartsColumnsType {
    Header: string[];
    accessor: keyof WorkPartsMainTableType;
}

const WorkerColumns: WorkPartsColumnsType[] = [
    {
        Header: ["Деталь"],
        accessor: "name",
    },
    {
        Header: ["Описание", "работ"],
        accessor: "work_type",
    },
    {
        Header: ["Ремонт"],
        accessor: "repair_hours",
    },
    {
        Header: ["С/У"],
        accessor: "installation_hours",
    },
    {
        Header: ["Р/С"],
        accessor: "RS_hours",
    },
    {
        Header: ["Окраска и", "полировка"],
        accessor: "paint_hours",
    },
    {
        Header: [],
        accessor: "is_deleted",
    }
];

export default WorkerColumns;