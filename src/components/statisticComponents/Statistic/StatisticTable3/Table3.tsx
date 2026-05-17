import React, {useMemo} from "react";
import "../../../../style/_vars.scss"
import {StatData} from "../StatT3Data.ts";
import {Column} from "react-table";
import {Table3DataType} from "./Table3Value.ts";
import MainTableColumns from "./Table3Columns.ts";
import MainTableWithoutClick from "../../../TablesComponents/MainTableWithoutClick.tsx";


interface Table3Type{
    table3Data: StatData[];
}

const Table3: React.FC<Table3Type> = ({table3Data}) => {
    const data: StatData[] = useMemo(() => table3Data, [table3Data]);
    const columns: Column<Table3DataType>[] = useMemo(() => MainTableColumns,[]);
    return (
        <div>
            <MainTableWithoutClick
                data={data}
                columns={columns}
                tableName={'StatTable3'}
            />
        </div>
    );
}

export default Table3;