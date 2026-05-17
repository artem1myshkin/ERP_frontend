import React, {useMemo} from "react";
import {Column} from "react-table"
import {GeneralListDataType} from "./GeneralListDataType.ts";
import GeneralListColumns from "./GeneralListColumns.ts";
import {ListType} from "../ListData.ts";
import "../../../style/listStyles/general__values.scss"
import GeneralTable from "../../TablesComponents/GeneralTable.tsx";

interface GeneralValuesTableProps {
    listData: ListType[];
}

const GeneralValuesTable: React.FC<GeneralValuesTableProps> = ({listData}) => {



const data: GeneralListDataType[] = useMemo(() => {
    const isCurrentMonth = (dateString: string | null) => {
        if (!dateString) return false;
        const date = new Date(dateString);
        const now = new Date();
        return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
    };

    const filteredList = listData.filter(item => item.in_fact !== null && item.out_fact === null);

    const autoCount = filteredList.length;
    const price = filteredList.reduce((acc, item) => acc + Number(item.price ?? 0), 0);
    const prepayment = filteredList.reduce((acc, item) => acc + Number(item.prepayment ?? 0), 0);

    // Считаем значения по всем элементам, если out_fact в текущем месяце
    const monthFilteredList = listData.filter(item => isCurrentMonth(item.out_fact));
    
    const materials = monthFilteredList.reduce((acc, item) => acc + (item.materials ?? 0), 0);
    const dye = monthFilteredList.reduce((acc, item) => acc + (item.paint ?? 0), 0);
    const salary = monthFilteredList.reduce((acc, item) => acc + (item.employeeSalary ?? 0), 0);
    const delivered = monthFilteredList.reduce((acc, item) => acc + Number(item.price ?? 0), 0) +
        monthFilteredList.reduce((acc, item) => acc + (item.details ?? 0), 0);

    return [
        {
            autoCount,
            price: price.toLocaleString('ru-RU'),
            prepayment: prepayment.toLocaleString('ru-RU'),
            materials: materials.toLocaleString('ru-RU'),
            dye: dye.toLocaleString('ru-RU'),
            salary: salary.toLocaleString('ru-RU'),
            delivered: delivered.toLocaleString('ru-RU'),
        }
    ];
}, [listData]);

    const columns: Column<GeneralListDataType>[] = useMemo(() => GeneralListColumns, []);

    return(
        <div>
            <GeneralTable
                data={data}
                columns={columns}
                tableName={`list-general-table`}
            />
        </div>

    );
}
export default GeneralValuesTable;