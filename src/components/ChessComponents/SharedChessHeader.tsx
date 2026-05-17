import React, {useMemo} from "react";
import "../../style/chessStyles/sharedChessHeader.scss";
import {topTableDataProps} from "./chessData.ts";
import {EmployeeType} from "../infoAboutServiceStation/EmployeeType.ts";

interface SharedChessHeaderProps {
    employees: EmployeeType[];
    employeeImages: { id: number; imageUrl: string | null }[] | undefined;
    firstTableData: topTableDataProps[];
    showTable: string;
}

interface ChessEmployeeColumn {
    id: number;
    name: string;
    imageUrl: string | null;
}

const CHESS_DATE_COL_WIDTH = 90;
const CHESS_TIME_COL_WIDTH = 60;
const CHESS_EMPLOYEE_COL_WIDTH = "4.6875vw";
const CHESS_SUMMARY_COL_WIDTH = 75;

const SharedChessHeader: React.FC<SharedChessHeaderProps> = ({
    employees,
    employeeImages,
    firstTableData,
    showTable,
}) => {
    const employeeColumns = useMemo<ChessEmployeeColumn[]>(() => {
        const seen = new Set<number>();

        return firstTableData
            .flatMap(car => car.employeeHours)
            .filter((employee) => {
                if (seen.has(employee.employee_id)) {
                    return false;
                }

                seen.add(employee.employee_id);
                return true;
            })
            .map((employee) => {
                const employeeInfo = employees.find(item => item.id === employee.employee_id);
                const employeeImage = employeeImages?.find(item => item.id === employee.employee_id);

                return {
                    id: employee.employee_id,
                    name: employeeInfo?.full_name ?? employee.employee_name,
                    imageUrl: employeeImage?.imageUrl ?? null,
                };
            });
    }, [employeeImages, employees, firstTableData]);

    const isTopTableVisible = showTable === "show";

    return (
        <div className="shared-chess-header">
            <div className="table-container">
                <table className="shared-chess-header__table">
                    <colgroup>
                        <col style={{ width: `${CHESS_DATE_COL_WIDTH}px` }} />
                        <col style={{ width: `${CHESS_TIME_COL_WIDTH}px` }} />
                        {employeeColumns.map((employee) => (
                            <col key={employee.id} style={{ width: CHESS_EMPLOYEE_COL_WIDTH }} />
                        ))}
                        <col style={{ width: `${CHESS_SUMMARY_COL_WIDTH}px` }} />
                        <col style={{ width: `${CHESS_SUMMARY_COL_WIDTH}px` }} />
                    </colgroup>
                    <tbody>
                        <tr>
                            <th colSpan={2} className="shared-chess-header__photo-cell shared-chess-header__photo-cell--empty" />
                            {employeeColumns.map((employee) => (
                                <th key={employee.id} className="shared-chess-header__photo-cell">
                                    {employee.imageUrl ? (
                                        <img
                                            className="shared-chess-header__avatar"
                                            src={employee.imageUrl}
                                            alt={employee.name}
                                        />
                                    ) : (
                                        <div className="shared-chess-header__avatar shared-chess-header__avatar--placeholder">
                                            {employee.name.slice(0, 1)}
                                        </div>
                                    )}
                                    <span className="shared-chess-header__employee-name">{employee.name}</span>
                                </th>
                            ))}
                            <th className={`shared-chess-header__photo-cell shared-chess-header__photo-cell--empty ${
                                isTopTableVisible ? "" : "shared-chess-header__photo-cell--muted"
                            }`} />
                            <th className={`shared-chess-header__photo-cell shared-chess-header__photo-cell--empty ${
                                isTopTableVisible ? "" : "shared-chess-header__photo-cell--muted"
                            }`} />
                        </tr>
                        <tr>
                            {isTopTableVisible ? (
                                <th colSpan={2} className="shared-chess-header__label shared-chess-header__label--first">
                                    Название машины
                                </th>
                            ) : (
                                <>
                                    <th className="shared-chess-header__label shared-chess-header__label--first">Дата</th>
                                    <th className="shared-chess-header__label">Время</th>
                                </>
                            )}
                            {employeeColumns.map((employee) => (
                                <th key={employee.id} className="shared-chess-header__label shared-chess-header__label--empty">
                                    {employee.name}
                                </th>
                            ))}
                            <th
                                className={`shared-chess-header__label shared-chess-header__label--summary ${
                                    isTopTableVisible ? "" : "shared-chess-header__label--muted"
                                }`}
                            >
                                Норма-часы
                            </th>
                            <th
                                className={`shared-chess-header__label shared-chess-header__label--summary ${
                                    isTopTableVisible ? "" : "shared-chess-header__label--muted"
                                }`}
                            >
                                Разница
                            </th>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SharedChessHeader;
