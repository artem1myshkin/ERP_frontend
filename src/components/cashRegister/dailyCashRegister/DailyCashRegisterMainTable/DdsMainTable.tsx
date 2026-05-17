import React, {useMemo, useRef, useEffect} from "react";
import {Column, useTable, useFilters} from "react-table";
import {DailyType} from "./DailyType.ts";
import {DailyMainTableType} from "./DailyCashMainValues.ts";
import DailyCashColumns from "./DailyCashMainColumns.ts";
import "../../../../style/cashRegisterStyles/dds.scss";


interface MainTableType {
    mainTableData: DailyType[];
}

const MainTable: React.FC<MainTableType> = ({mainTableData}) => {
    const tableRef = useRef<HTMLTableElement>(null); // Создаем ссылку на таблицу
    const data: DailyType[] = useMemo(() => {
        const transformedData = mainTableData.map(table => ({
            ...table,
            date: (table.date ?? "").substring(0,10),
        }));
        return transformedData;
    }, [mainTableData]);
    const columns: Column<DailyMainTableType>[] = useMemo(() => DailyCashColumns,[]);


    // Создаем таблицу с фильтрацией
    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        rows,
        prepareRow,
    } = useTable(
        {
            columns,
            data,
            initialState: { hiddenColumns: [] },
        },
        useFilters // Включаем возможность фильтрации
    );

    // Фильтруем строки по вашим условиям
    const filteredRows = rows.filter(
        (row) =>
                !(
            row.original.cost_sub_category == "0" &&
            row.original.carCost_car_id == 0 &&
            row.original.cost_cost == 0 &&
            row.original.type == 2 &&
            row.original.received_employee == "0"
        )
    );

        // Прокрутка к низу таблицы при изменении данных
    useEffect(() => {
        if (tableRef.current) {
            tableRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
        }
    }, [mainTableData]);

    return (
        <section className="dds-table">
            <div className="table-container">
                <table className="dds-table__table" ref={tableRef} {...getTableProps()}>
                    <thead className="dds-table__thead">
                    {headerGroups.map((headerGroup) => {
                        const {key, ...restHeaderGroupProps} =
                            headerGroup.getHeaderGroupProps();
                        return (
                            <tr className="dds-table__columns" key={key} {...restHeaderGroupProps}>
                                {headerGroup.headers.map((column) => {
                                    const {key, ...restColumn} = column.getHeaderProps();
                                    return (
                                        <th className="dds-table__column-name" key={key} {...restColumn}>
                                            {column.render("Header") !== null && column.render("Header") !== undefined && (
                                                column.render("Header")
                                            )}
                                        </th>
                                    );
                                })}
                            </tr>
                        );
                    })}
                    </thead>
                    <tbody className="dds-table__tbody" {...getTableBodyProps()}>
                    {filteredRows.map((row) => {
                        prepareRow(row);
                        const {key, ...restRowProps} = row.getRowProps();
                        return (
                            <tr
                                className={`dds-table__values`}
                                key={key}
                                {...restRowProps}
                            >
                                {row.cells.map((cell) => {
                                    const {key, ...restCellProps} = cell.getCellProps();
                                    return (
                                        <td
                                            className={`dds-table__value 
                                                ${["cost_category", "cost_sub_category",].includes(cell.column.id) ? "dds-table__value__literal" : ""}
                                                ${row.original.type === 2 ? "dds-table__value_type2" : ""}
                                            `}
                                            key={key}
                                            {...restCellProps}
                                        >
                                            {
                                                (row.original.type === 1) && cell.render("Cell")
                                            }
                                            {
                                                (cell.column.id === "date" && row.original.type === 2) && cell.render("Cell")
                                            }
                                            {
                                                (cell.column.id === "cost_cost" && row.original.type === 2) && (row.original.cost_sub_category == "0" ? "" : row.original.cost_sub_category)
                                            }
                                            {
                                                (cell.column.id === "received_amount" && row.original.type === 2) && (row.original.carCost_car_id == 0 ? "" : row.original.carCost_car_id)
                                            }
                                            {
                                                (cell.column.id === "detail_cost" && row.original.type === 2) && (row.original.cost_cost == 0 ? "" : row.original.cost_cost)
                                            }
                                            {
                                                (cell.column.id === "cost_category" && row.original.type === 2) && "Касса на конец дня:"
                                            }
                                            {
                                                (cell.column.id === "cost_sub_category" && row.original.type === 2) && row.original.carCost_car_name
                                            }
                                            {
                                                (cell.column.id === "car_income" && row.original.type === 2) && row.original.received_employee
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
        </section>
    );

}

export default MainTable;