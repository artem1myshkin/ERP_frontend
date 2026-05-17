import React, {useMemo} from "react";
import {Table1DataType} from "./Table1Values.ts";
import {Column} from "react-table";
import MainTableColumns from "./Table1Columns.ts";
import MainTableWithoutClick from "../../../TablesComponents/MainTableWithoutClick.tsx";
import {StatData} from "../StatT3Data.ts";

interface Table1Type{
    table1Data: StatData[];
}

const Table1: React.FC<Table1Type> = ({table1Data}) => {
    const data: StatData[] = useMemo(() => table1Data, [table1Data]);
    const columns: Column<Table1DataType>[] = useMemo (() => MainTableColumns,[]);
    return(
        <div style={{ marginTop: '100px' }}>
            <MainTableWithoutClick
            data={data}
            columns={columns}
            tableName={'StatTable1'}
        />
        </div>

    );
}

export default Table1;