import {Column, useTable} from "react-table";
import "../../style/tableStyles/general-table.scss"

interface GeneralTableType<T extends object> {
    data: T[];
    columns: Column<T>[];
    tableName: string;
}

const GeneralTable = <T extends object>({data, columns, tableName}: GeneralTableType<T>) => {
    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        rows,
        prepareRow
    } = useTable({data, columns});

    return (
        <div className={`general-table ${tableName}`}>
            <div className="table-container">
                <div className={`general-table__inner ${tableName}__inner`}>
                    <table {...getTableProps()}>
                        <thead>
                        {headerGroups.map((headerGroup) => {
                            const {key, ...restHeaderGroupProps} =
                                headerGroup.getHeaderGroupProps();
                            return (
                                <tr key={key} {...restHeaderGroupProps}>
                                    {headerGroup.headers.map((column) => {
                                        const {key, ...restColumn} = column.getHeaderProps();
                                        return (
                                            <th className={`general-table__column-name ${tableName}__column-name`}
                                                key={key} {...restColumn}>
                                                {column.render("Header") !== null && column.render("Header") !== undefined && (
                                                    Array.isArray(column.render("Header"))
                                                        ? (column.render("Header") as string[]).map((item: string, index: number) =>
                                                            <div key={index}>{item}</div>)
                                                        : column.render("Header")
                                                )}
                                            </th>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                        </thead>
                        <tbody {...getTableBodyProps}>
                        {rows.map((row) => {
                            prepareRow(row);
                            const {key, ...restRowProps} = row.getRowProps();
                            return (
                                <tr key={key} {...restRowProps}>
                                    {row.cells.map((cell) => {
                                        const {key, ...restCellProps} = cell.getCellProps();
                                        return (
                                            <td className={`general-table__column-value ${tableName}__column-value`}
                                                key={key} {...restCellProps}>
                                                {cell.render("Cell")}
                                            </td>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default GeneralTable;