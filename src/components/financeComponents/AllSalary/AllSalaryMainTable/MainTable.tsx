import React, {useMemo} from 'react';
import {MainTableDataType} from "./MainTableValues.ts";
import {AllSalaryType} from "../AllSalaryData.ts";
import {Column} from "react-table";
import MainTableColumns from "./MainTableColumns.ts";
import MainTableWithoutClick from "../../../TablesComponents/MainTableWithoutClick.tsx";

interface AllSalaryTableType {
    allSalaryData: AllSalaryType[];
}

const AllSalaryMainTable: React.FC<AllSalaryTableType> = ({allSalaryData}) => {
    const data: MainTableDataType[] = useMemo(() => allSalaryData, [allSalaryData]);
    const columns: Column<MainTableDataType>[] = useMemo(() => MainTableColumns, []);

    return(
        <MainTableWithoutClick
            data={data}
            columns={columns}
            tableName={`all-salary`}
        />
    );
};

export default AllSalaryMainTable;