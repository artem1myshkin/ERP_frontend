import React, {useMemo} from "react";
import {topTableDataProps} from "../chessData.ts";
import "../../../style/chessStyles/topTable.scss";

interface TopTableProps {
    firstTableData: topTableDataProps[];
}

interface RowData {
    car_name: string;
    totalHours: number;
    difHours: number;
    [key: string]: number | string;
}

const CHESS_DATE_COL_WIDTH = 90;
const CHESS_TIME_COL_WIDTH = 60;
const CHESS_EMPLOYEE_COL_WIDTH = "4.6875vw";
const CHESS_SUMMARY_COL_WIDTH = 75;

const TopTable: React.FC<TopTableProps> = ({ firstTableData }) => {
    const employeeKeys = useMemo(() => {
        return Array.from(
            new Set(firstTableData.flatMap(car =>
                car.employeeHours.map(emp => `${emp.employee_id}-${emp.employee_name}`)
            ))
        );
    }, [firstTableData]);

    const data = useMemo<RowData[]>(() => {
        return firstTableData.map(car => {
            const row: RowData = {
                car_name: car.car_name,
                totalHours: car.totalHours,
                difHours: car.difHours,
            };

            let currentHours = 0;
            car.employeeHours.forEach(employee => {
                row[`${employee.employee_id}-${employee.employee_name}`] = employee.employee_hours;
                currentHours += Number(employee.employee_hours);
            });

            row.difHours = car.totalHours - currentHours;
            return row;
        });
    }, [firstTableData]);

    return (
        <div className="chess-top-table">
            <div className="table-container">
                <table className="chess-top-table__table">
                    <colgroup>
                        <col style={{ width: `${CHESS_DATE_COL_WIDTH}px` }} />
                        <col style={{ width: `${CHESS_TIME_COL_WIDTH}px` }} />
                        {employeeKeys.map((key) => (
                            <col key={key} style={{ width: CHESS_EMPLOYEE_COL_WIDTH }} />
                        ))}
                        <col style={{ width: `${CHESS_SUMMARY_COL_WIDTH}px` }} />
                        <col style={{ width: `${CHESS_SUMMARY_COL_WIDTH}px` }} />
                    </colgroup>
                    <tbody>
                        {data.map((row, index) => (
                            <tr key={index} className="chess-top-table__row">
                                <td colSpan={2} className="chess-top-table__td chess-top-table__td--name">
                                    {row.car_name}
                                </td>
                                {employeeKeys.map((key) => (
                                    <td key={key} className="chess-top-table__td">
                                        {row[key]}
                                    </td>
                                ))}
                                <td className="chess-top-table__td">{row.totalHours}</td>
                                <td className={`chess-top-table__td ${row.difHours === 0 ? "value__correct" : "value__incorrect"}`}>
                                    {row.difHours}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TopTable;

