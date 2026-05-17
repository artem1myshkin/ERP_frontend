import "../style/_global.scss";
import "../style/_vars.scss";
import "../style/financeStyles/salary_n_expenses.scss";
import {getExpensesData} from "./financeComponents/Expenses/ExpensesFunctions/GetExpensesData.tsx";
import {useQuery} from "react-query";
import AddExpenceHeader from "./financeComponents/Expenses/AddExpenseHeader.tsx";
import MainTable from "./financeComponents/Expenses/ExpensesMainTable/MainTable.tsx";
import React, {useMemo, useState} from "react";
import {ExpensesType} from "./financeComponents/Expenses/ExpensesData.ts";
import {Column} from "react-table";
import {MainTableDataType} from "./financeComponents/Expenses/ExpensesMainTable/MainTableValues.ts";
import MainTableColumns from "./financeComponents/Expenses/ExpensesMainTable/MainTableColumns.ts";
import SkeletonTable from "./TablesComponents/SkeletonTable.tsx";

interface ExpensesLayoutProps{
    token: string | null
}


const ExpensesLayout: React.FC<ExpensesLayoutProps> = ({token}) => {

    const {data: expensesData, isLoading, isError, refetch} = useQuery("expensesData", () => getExpensesData(token));
    const [costsType, setCostsType] = useState<string>("withoutCar");
    const handleRefetch = async (): Promise<void> => {
        await refetch();
    };

    const initialNewExpenseState: ExpensesType = {
        table_type:  null,
        category: null,
        car_name: null,
        car_number: null,
        car_id: null,
        cost: null,
        expense_type: null,
        id: null,
        info: null,
        payment_date: null,
        receipt_date: null,
        full_name: null,
        version: null,
        timestamp: null,
        is_deleted: null,
    };

    const skeletonData = Array.from({ length: 30 }, () => ({ ...initialNewExpenseState }));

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
    } else if (!expensesData) {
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
                        <AddExpenceHeader
                            costsType={costsType}
                            setCostsType={setCostsType}
                        />
                    </div>
                    <MainTable
                    token={token}
                    expensesData={expensesData}
                    handleRefetch={handleRefetch}
                    costsType={costsType}
                    />
                </div>
            </div>
        );
    }
}


export default ExpensesLayout;
