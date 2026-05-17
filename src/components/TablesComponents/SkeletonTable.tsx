import {Column, useTable} from "react-table";
import "../../style/tableStyles/main-table.scss";
import Placeholder from "../UI/PlaceHolder.tsx";


interface MainTableType<T extends object> {
    data: T[];
    columns: Column<T>[];
}

const MainTableWithoutClick = <T extends object>({data, columns}: MainTableType<T>) => {

    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        rows,
        prepareRow
    } = useTable({data, columns});

    return (
        <div className={`main-table`}>
            <div className={`table-container`}>
                <table className={`main-table__table`} {...getTableProps()}>
                    <thead className={`main-table__thead`}>
                    {headerGroups.map((headerGroup) => {
                        const {key, ...restHeaderGroupProps} =
                            headerGroup.getHeaderGroupProps();
                        return (
                            <tr className={`main-table__columns`}
                                key={key} {...restHeaderGroupProps}>
                                {headerGroup.headers.map((column) => {
                                    const {key, ...restColumn} = column.getHeaderProps();
                                    return (
                                        <th className={`main-table__column-name`}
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
                    <tbody className={`main-table__tbody`} {...getTableBodyProps()}>
                    {rows.map((row) => {
                        prepareRow(row);
                        const {key, ...restRowProps} = row.getRowProps();
                        return (
                            <tr className={`main-table__values`} key={key} {...restRowProps}>
                                {row.cells.map((cell) => {
                                    const {key, ...restCellProps} = cell.getCellProps();
                                    return (
                                        <td
                                            className={`main-table__value`}
                                            key={key}
                                            {...restCellProps}
                                        >
                                            {
                                                <Placeholder/>
                                            }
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
    );
}

export default MainTableWithoutClick;