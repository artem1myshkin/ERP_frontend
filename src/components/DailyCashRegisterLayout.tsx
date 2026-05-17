import React, {useMemo} from 'react';
import {useQuery} from "react-query";
import {getDailyData} from "./cashRegister/dailyCashRegister/DailyCashRegisterFunctions/getDailyData.tsx";
import "../style/financeStyles/salary_n_expenses.scss";
import MainTable from "./cashRegister/dailyCashRegister/DailyCashRegisterMainTable/DdsMainTable.tsx";
import {Column} from "react-table";
import {DailyMainTableType} from "./cashRegister/dailyCashRegister/DailyCashRegisterMainTable/DailyCashMainValues.ts";
import DailyCashColumns from "./cashRegister/dailyCashRegister/DailyCashRegisterMainTable/DailyCashMainColumns.ts";
import SkeletonTable from "./TablesComponents/SkeletonTable.tsx";

interface DailyCashRegisterLayoutType{
    token: string | null;
}

const DailyCashRegisterLayout: React.FC<DailyCashRegisterLayoutType> = ({token}) => {



    const today = new Date();
    const todayYear = today.getFullYear();
    const todayMonth = String(today.getMonth()+1).padStart(2, '0');
    const todayDay = String(today.getDate()).padStart(2, '0');
    const formattedDate = `${todayYear.toString()}-${todayMonth.toString()}-${todayDay.toString()}`;


    const {data: dailyCashRegisterData, isLoading, isError} = useQuery("dailyCashRegisterData", async () => await getDailyData(formattedDate, token));

    const initialNewElementState = {
        date: null,
        cost_category: null,
        cost_sub_category: null,
        cost_cost: null,
        carCost_car_id: null,
        car_income: null,
        car_name: null,
        carCost_car_name: null,
        received_employee: null,
        received_amount: null,
        detail_name: null,
        detail_cost: null,
        detail_car_id: null,
        detail_car_name: null,
        car_income_prepayment: null,
        type: null,
    }

    const skeletonData = Array.from({ length: 30 }, () => ({ ...initialNewElementState }));

    const columns: Column<DailyMainTableType>[] = useMemo(() => DailyCashColumns,[]);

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
    } else if(dailyCashRegisterData !== undefined) {
        return (
            <div>
                <MainTable mainTableData={dailyCashRegisterData}/>
            </div>
        );
    }
};

export default DailyCashRegisterLayout;
