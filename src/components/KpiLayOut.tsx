import React, {useState} from "react";
import {Column} from "react-table";
import {useQuery} from "react-query";
import KpiGeneralValueHeader from "./statisticComponents/KPI/KpiGeneralValueHeader.tsx";
import MainTable from "./statisticComponents/KPI/KpiMaintable/MainTable.tsx";
import {getKPIData} from "./statisticComponents/KPI/KPIFunctions/getKPIData.ts";
import SkeletonTable from "./TablesComponents/SkeletonTable.tsx";
import MainTableColumns from "./statisticComponents/KPI/KpiMaintable/MainTableColumns.ts";
import {MainTableDataType} from "./statisticComponents/KPI/KpiMaintable/MainTableValue.ts";

interface KpiProps {
    token: string | null;
}

const KpiLayOut: React.FC<KpiProps> = ({token}) => {
    const {data: kpiData, isLoading: kpiLoading, isError: kpiError, refetch} = useQuery('kpiData', () => getKPIData(token));
    const handleRefetch = async (): Promise<void> => {
        await refetch();
    };
    const [salary, setSalary] = useState<number>(90000);
    const [gross, setGross] = useState<number>(1144820);
    const skeletonData: MainTableDataType[] = Array.from({ length: 6 }, (_, index) => ({
        id: index + 1,
        efficiency: "",
        weight: 0,
        plan: 0,
        fact: null,
        percent: null,
        notion: "",
    }));
    const skeletonColumns: Column<MainTableDataType>[] = MainTableColumns as Column<MainTableDataType>[];

    if (kpiLoading) {
        return <div className="kpi-layout"><SkeletonTable data={skeletonData} columns={skeletonColumns} /></div>;
    }

    if (kpiError) {
        return <div className="kpi-layout"><h1>Извините. Произошла ошибка.</h1></div>;
    }

    if (kpiData !== undefined) {
        return (
            <div className="kpi-layout">
                <KpiGeneralValueHeader incomeGross={gross} baseSalary={salary} monthYear={"Январь 2024"} setSalary={setSalary} setGross={setGross}/>
                <MainTable mainTableData={kpiData} handleRefetch={handleRefetch} token={token} salary={salary}/>
            </div>
        );
    }
};

export default KpiLayOut;
