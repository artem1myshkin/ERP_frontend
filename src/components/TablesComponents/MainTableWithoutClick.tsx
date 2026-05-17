import React, { useState, useCallback } from 'react';
import { Column, useTable } from "react-table";
import "../../style/tableStyles/main-table.scss";

interface MainTableType<T extends object> {
    data: T[];
    columns: Column<T>[];
    tableName: string;
}

const MainTableWithoutClick = <T extends object>({ data, columns, tableName }: MainTableType<T>) => {
    const [columnWidths, setColumnWidths] = useState<Record<string, number>>({});

    const handleMouseDown = useCallback((e: React.MouseEvent, columnId: string) => {
        e.preventDefault();
        const startX = e.clientX;
        const startWidth = columnWidths[columnId] || 100; // начальная ширина колонки

        const handleMouseMove = (moveEvent: MouseEvent) => {
            const newWidth = startWidth + (moveEvent.clientX - startX);
            setColumnWidths(prevWidths => ({
                ...prevWidths,
                [columnId]: newWidth,
            }));
        };

        const handleMouseUp = () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    }, [columnWidths]);

    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        rows,
        prepareRow
    } = useTable({ data, columns });

    return (
        <div className={`main-table ${tableName}`}>
            <div className={`table-container ${tableName}-container`}>
                <table className={`main-table__table ${tableName}__table`} {...getTableProps()}>
                    <thead className={`main-table__thead ${tableName}__thead`}>
                    {headerGroups.map((headerGroup) => {
                        const {key, ...restHeaderGroupProps} =
                            headerGroup.getHeaderGroupProps();
                        return (
                            <tr className={`main-table__columns ${tableName}__columns`} key={key} {...restHeaderGroupProps}>
                                {headerGroup.headers.map((column) => {
                                    const { key, ...restColumn } = column.getHeaderProps();
                                    const width = columnWidths[column.id]; // используем ширину из состояния или 100 по умолчанию

                                    // Для шахматки: столбцы сотрудников с фиксированной шириной
                                    const isChessEmployeeCol = tableName === "chessTop" &&
                                        !["car_name", "totalHours", "difHours"].includes(column.id);
                                    const colStyle = isChessEmployeeCol
                                        ? { width: "4.6875vw", minWidth: "4.6875vw", maxWidth: "4.6875vw" }
                                        : { width };

                                    return (
                                        <th
                                            className={`main-table__column-name ${tableName}__column-name`}
                                            key={key}
                                            {...restColumn}
                                            style={colStyle}
                                        >
                                            {/* Скрываем текст хедера для шахматки — он в SharedChessHeader */}
                                            {tableName === "chessTop" ? null : column.render("Header")}
                                            <div
                                                onMouseDown={(e) => { handleMouseDown(e, column.id); }}
                                                style={{
                                                    cursor: 'col-resize',
                                                    position: 'absolute',
                                                    right: 0,
                                                    top: 0,
                                                    height: '100%',
                                                    width: '5px',
                                                    zIndex: 1,
                                                }}
                                            />
                                        </th>
                                    );
                                })}
                            </tr>
                        );
                    })}
                    </thead>
                    <tbody className={`main-table__tbody ${tableName}__tbody`} {...getTableBodyProps()}>
                    {rows.map((row) => {
                        prepareRow(row);
                        const {key, ...restRowProps} = row.getRowProps();
                        return (
                            <tr className={`main-table__values`} key={key} {...restRowProps}>
                                {row.cells.map((cell) => {
                                    const {key, ...restCellProps} = cell.getCellProps();
                                    return (
                                        <td
                                            className={`main-table__value
                                            ${["date", "car_name", "car_number",].includes(cell.column.id) ? "main-table__value__literal" : ""}
                                            ${["row_value"].includes(cell.column.id) ? "main-table__value__literal" : ""}
                                            ${tableName === "chessTop" && !["car_name", "totalHours", "difHours"].includes(cell.column.id) ? "main-table__value--chess-employee" : ""}
                                            ${  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                                // @ts-expect-error
                                                ["difHours"].includes(cell.column.id) && row.original.difHours == 0 ? "value__correct" : ""}
                                            ${  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                                // @ts-expect-error
                                                ["difHours"].includes(cell.column.id) && row.original.difHours != 0 ? "value__incorrect" : ""}
                                                ${["january", "february", 'march', 'april', 'mai',
                                                'june', 'july', 'august', 'sep', 'oct',
                                                'november', 'december'].includes(cell.column.id) ? "main-table__value__numeral" : ""}
                                                `}
                                            key={key}
                                            {...restCellProps}
                                        >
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
    );
};

export default MainTableWithoutClick;
