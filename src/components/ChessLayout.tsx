import React, {useMemo, useState} from 'react';
import "../style/partsStyles/parts__container.scss";
import TopTable from "./ChessComponents/topTable/TopTable.tsx";
import {useQuery} from "react-query";
import {getChessDataTopTable} from "./ChessComponents/chessFunctions/GetChessDataTop.tsx";
import {getChessDataDownTable} from "./ChessComponents/chessFunctions/GetChessDataDown.tsx";
import DownTable from "./ChessComponents/downTable/DownTable.tsx";
import ChessControl from "./ChessComponents/ChessControl.tsx";
import {getEmployees} from "./infoAboutServiceStation/Functions/getEmplpyees.ts";
import {getImage} from "./infoAboutServiceStation/Functions/getImage.ts";
import SkeletonTable from "./TablesComponents/SkeletonTable.tsx";
import {Column} from "react-table";
import SharedChessHeader from "./ChessComponents/SharedChessHeader.tsx";

interface ChessLayoutProps {
    token: string | null;
}

interface ChessSkeletonRow {
    work_date: string | null;
    hour: string | null;
    employee_1: string | null;
    employee_2: string | null;
    employee_3: string | null;
    employee_4: string | null;
    totalHours: string | null;
    difHours: string | null;
}


const ChessLayout: React.FC<ChessLayoutProps> = ({token}) => {

    const [showTable, setShowTable] = useState<string>("hide");
    const chessDate = useMemo(() => new Date().toISOString(), []);
    const skeletonColumns: Column<ChessSkeletonRow>[] = useMemo(() => ([
        { Header: "Дата", accessor: "work_date" },
        { Header: "Время", accessor: "hour" },
        { Header: "Мастер 1", accessor: "employee_1" },
        { Header: "Мастер 2", accessor: "employee_2" },
        { Header: "Мастер 3", accessor: "employee_3" },
        { Header: "Мастер 4", accessor: "employee_4" },
        { Header: "Норма-часы", accessor: "totalHours" },
        { Header: "Разница", accessor: "difHours" },
    ]), []);
    const skeletonData: ChessSkeletonRow[] = useMemo(() => (
        Array.from({ length: 14 }, () => ({
            work_date: null,
            hour: null,
            employee_1: null,
            employee_2: null,
            employee_3: null,
            employee_4: null,
            totalHours: null,
            difHours: null,
        }))
    ), []);

    const {data: firstTableData, isLoading: firstTableIsLoading, isError: firstTableIsError, refetch: refetchTop} = useQuery("firstTableData", () => getChessDataTopTable(token));
    const {data: secondTableData, isLoading: secondTableIsLoading, isError: secondTableIsError, refetch} = useQuery("secondTableData", () => getChessDataDownTable(token,chessDate));
    const { data: employees, isLoading: employeesLoading} = useQuery("employeedata", () => getEmployees(token));


    const handleRefetch = async (): Promise<void> => {
        await refetch();
        await refetchTop();
    };

    // Получаем фотографии сотрудников из кэша react-query
    const idImageMap = useMemo(() =>
        Array.isArray(employees)
            ? employees.reduce<Record<number, number | null>>((acc, emp) => {
                if (emp.id !== null && emp.image !== null) acc[emp.id] = emp.image;
                return acc;
            }, {})
            : undefined,
        [employees]
    );

    const { data: employeeImages } = useQuery(
        ["employeeImages", idImageMap],
        () => getImage(token, idImageMap),
        {
            enabled: !!token && Array.isArray(employees),
            staleTime: 1000 * 60 * 10,
            cacheTime: 1000 * 60 * 30,
        }
    );

    if (firstTableIsLoading || secondTableIsLoading || employeesLoading) return (
        <div>
            <SkeletonTable data={skeletonData} columns={skeletonColumns}/>
        </div>);
    if (firstTableIsError || secondTableIsError) return (
        <div>
            <h1>Извините, произошла ошибка</h1>
        </div>);
    else if (firstTableData !== undefined && secondTableData !== undefined && Array.isArray(employees)) {
        return (
            <>
                <div className="chess_control-container">
                    <ChessControl showTable={showTable} setShowTable={setShowTable}/>
                </div>
                <SharedChessHeader
                    employees={employees}
                    employeeImages={employeeImages}
                    firstTableData={firstTableData}
                    showTable={showTable}
                />
                <div className={`first-table_container ${showTable === "hide" ? 'hidden' : 'shown'}`}>
                    <TopTable firstTableData={firstTableData}/>
                </div>
                    <DownTable
                        handleRefetch={handleRefetch}
                        token={token}
                        formattedDate={chessDate}
                        firstTableData={firstTableData}
                        secondTableData={secondTableData}
                    />
            </>
                );
                }
                };

export default ChessLayout;
