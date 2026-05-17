import React, {useMemo, useState} from "react";
import "../style/_global.scss";
import "../style/_vars.scss";
import "../style/financeStyles/salary_n_expenses.scss";
import {useQuery} from "react-query";
import {getSalaryData} from "./financeComponents/Salary/SalaryFunctions/GetSalaryData.tsx";
import MainTable from "./financeComponents/Salary/SalaryMainTable/MainTable.tsx";
import AddSalaryHeader from "./financeComponents/Salary/AddSalaryHeader.tsx";
import {animated, useSpring} from "react-spring";
import AllSalaryLayout from "./financeComponents/AllSalaryLayout.tsx";
import {SalaryType} from "./financeComponents/Salary/SalaryData.ts";
import {Column} from "react-table";
import {MainTableDataType} from "./financeComponents/Salary/SalaryMainTable/MainTableValues.ts";
import MainTableColumns from "./financeComponents/Salary/SalaryMainTable/MainTableColumns.ts";
import SkeletonTable from "./TablesComponents/SkeletonTable.tsx";

interface SalaryLayoutProps{
    token: string | null;
}
const SalaryLayout: React.FC<SalaryLayoutProps> = ({token}) =>{
    const [isFinance, setIsFinance] = useState<string>("salary");
    const {data: salaryData,isLoading,isError,refetch} = useQuery("salaryData",() => getSalaryData(token))
    const opacityAnimationSalaryTable = useSpring({
        opacity: isFinance == "salary" || isFinance == "salaryCar" || isFinance == "payout" ? 1 : 0,
        config: {
            tension: 200,
            friction: 10
        }
    });


    const opacityAnimationAllSalaryTable = useSpring({
        opacity: isFinance == "allsalary" ? 1 : 0,
        config: {
            tension: 200,
            friction: 10
        }
    });
    const handleRefetch = async (): Promise<void> => {
        await refetch();
    };

    const initialNewElementState: SalaryType = {
        id: null,
        version: null,
        table_type:  null,
        salary_type: null,
        car_id: null,
        salary_date: null,
        employee_id: null,
        full_name: null,
        earned: null,
        car_name: null,
        car_number: null,
        amount: null,
        received_type: null,
        timestamp: null,
        is_deleted: null,
    }

    const skeletonData = Array.from({ length: 30 }, () => ({ ...initialNewElementState }));

    const columns: Column<MainTableDataType>[] = useMemo(() => MainTableColumns, []);

    if (isLoading) {
        return (
            <div>
                <SkeletonTable data={skeletonData} columns={columns}/>
            </div>);
    } else if (isError) {
        return (
            <div>
                <h1>Ошибка при получении данных</h1>
            </div>
        );
    } else if (!salaryData) {
        return (
            <div>
                <h1>Данные не загружены</h1>
            </div>
        );
    } else {
        return (
            <div>
                <div className="content_container">
                <div className="add-button_container">
                    <AddSalaryHeader
                    isFinance={isFinance}
                    setIsFinance={setIsFinance}
                    />
                </div>

                {isFinance == "salary" || isFinance == "salaryCar" || isFinance == "payout" ?
                <animated.section style={opacityAnimationSalaryTable}>
                    <MainTable
                    token={token}
                    salaryData={salaryData}
                    handleRefetch={handleRefetch}
                    isFinance={isFinance}
                    />
                </animated.section>
                    : <animated.section style={opacityAnimationAllSalaryTable}>
                        <AllSalaryLayout token={token}/>
                    </animated.section>

                }
                </div>
            </div>
        );
    }

}
export default SalaryLayout;
