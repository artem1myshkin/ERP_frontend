import React from "react";
import "../../style/_global.scss";
import "../../style/_vars.scss";
import {Spin} from "antd";
import {useQuery} from "react-query";
import {getAllSalaryData} from "./AllSalary/AllSalaryFunctions/GetAllSalaryData.tsx";
import AllSalaryMainTable from "./AllSalary/AllSalaryMainTable/MainTable.tsx";

interface AllSalaryProps {
    token: string | null;
}

const AllSalaryLayout: React.FC<AllSalaryProps> = ({token}) => {

    const {data: allSalaryData,isLoading,isError} = useQuery("allSalaryData",() => getAllSalaryData(token));


    if (isLoading) {
        return <Spin fullscreen />;
    } else if (isError) {
        return <h1>Ошибка при получении данных</h1>;
    } else if (!allSalaryData) {
        return <h1>Данные не загружены</h1>;
    } else {
        return (
            <div>
                <AllSalaryMainTable allSalaryData={allSalaryData}/>
            </div>
        )
    }
}

export default AllSalaryLayout;