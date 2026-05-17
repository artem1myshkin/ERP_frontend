import React, {useMemo, useState} from 'react';
import ProfitCalculation from "./cashRegister/globalCashRegister/ProfitСalculation.tsx";
import {useQuery} from "react-query";
import GeneralCashRegisterGeneralTable
    from "./cashRegister/globalCashRegister/GlobalCashRegisterGeneralTable/GlobalCashRegisterGeneralTable.tsx";

import {getGeneralListData} from "./cashRegister/globalCashRegister/GlobalCashRegisterFunctions/GetDebtCashRegisterData.tsx";
import GlobalCashRegisterMainTable
    from "./cashRegister/globalCashRegister/GlobalCashRegisterMainTable/GlobalCashRegisterMainTable.tsx";
import {
    GeneralCashRegisterGeneralTableType,
    SelectedCarInfoType
} from "./cashRegister/globalCashRegister/GeneralCashRegisterData.ts";
import {
    getGeneralTableData
} from "./cashRegister/globalCashRegister/GlobalCashRegisterFunctions/GetGeneralCashRegisterData.tsx";
import {getUndefinedCars} from "./cashRegister/globalCashRegister/GlobalCashRegisterFunctions/GetUndefinedCars.tsx";
import "../style/listStyles/content_container.scss";
import {getCashCarData} from "./cashRegister/globalCashRegister/GlobalCashRegisterFunctions/GetCarCash.ts";
import "../style/cashRegisterStyles/globalCash.scss";
import {Column} from "react-table";
import {
    GlobalCashRegisterDebtsAndInsurancesColumns
} from "./cashRegister/globalCashRegister/GlobalCashRegisterMainTable/GlobalCashRegisterMainColumns.ts";
import {MainTableDataType} from "./cashRegister/globalCashRegister/GlobalCashRegisterDebtTable/PayTypeMainValues.ts";
import MainTableCashColumns from "./cashRegister/globalCashRegister/GlobalCashRegisterDebtTable/CashTypeMainColumns.ts";
import SkeletonTable from "./TablesComponents/SkeletonTable.tsx";
//import {getDebtData} from "./cashRegister/globalCashRegister/GlobalCashRegisterFunctions/GetDebtData.ts";

interface GeneralCashRegisterLayoutType {
    token: string | null;
}

const GlobalCashRegisterLayout: React.FC<GeneralCashRegisterLayoutType> = ({
                                                                               token,
                                                                           }) => {

    const [carIsSelected, setCarIsSelected] = useState<boolean>(false);
    const [selectedTable, setSelectedTable] = useState<string>("debt");
    const [selectedCar, setSelectedCar] = useState<SelectedCarInfoType>({
        car_name: "",
        price: "",
        salary: "",
        details: "",
        elem: "",
        expenses: "",
        brutto: "",
        rent: "",
        salaryRatio: ""
    });

    //const {data: debtDataReal} = useQuery("debtDataReal", () => getDebtData(token));

    //if (debtDataReal) console.log(debtDataReal)

    const {
        data: generalCashRegisterData,
        isLoading: generalCashRegisterDataLoading,
        isError: generalCashRegisterDataError
    } = useQuery("generalCashRegisterData", () => getGeneralTableData(token));

    const {
        data: debtData,
        isLoading: debtDataLoading,
        isError: debtDataError,
        refetch: refetchDebt,
    } = useQuery("debtData", () => getGeneralListData(token));


    const {
        data: payData,
        isLoading: payLoading,
        isError: payError,
        refetch,
    } = useQuery("payData", () => getUndefinedCars(token));

    const {
        data: cashData,
        isLoading: cashLoading,
        isError: cashError,
        refetch: refetchCash,
    } = useQuery("cashData", () => getCashCarData(token));

    const handleRefetch = async (): Promise<void> => {
        await refetch();
    };

    const handleRefetchDebt = async (): Promise<void> => {
        await refetchDebt();
    }

    const handleRefetchCash = async (): Promise<void> => {
        await refetchCash();
    }

    const initialNewElementState1: GeneralCashRegisterGeneralTableType = {
        car_number: "",
        car_name: "",
        debt: "",
    }

    const skeletonData1 = Array.from({ length: 5 }, () => ({ ...initialNewElementState1 }));

    const columns: Column<GeneralCashRegisterGeneralTableType>[] = useMemo(() => GlobalCashRegisterDebtsAndInsurancesColumns, []);

    const initialNewElementState2: MainTableDataType = {
        id: null,
        version: null,
        name: null,
        contacts: null,
        in_plan: null,
        in_fact: null,
        out_plan: null,
        out_fact: null,
        price: null,
        prepayment: null,
        info: null,
        pay_type: null,
        client_name: null,
    }

    const skeletonData2 = Array.from({ length: 7 }, () => ({ ...initialNewElementState2 }));

    const columns2: Column<MainTableDataType>[] = useMemo(() => MainTableCashColumns, []);

    if (debtDataLoading || generalCashRegisterDataLoading || payLoading || cashLoading) {
        return (
            <div>
                <div className="skeleton-table-container">
                    <SkeletonTable data={skeletonData1} columns={columns}/>
                    <SkeletonTable data={skeletonData2} columns={columns2}/>
                </div>
            </div>);
    } else if (debtDataError || generalCashRegisterDataError || payError || cashError) {
        return (
            <div>
                <h1>Ошибка при получении данных</h1>
            </div>
        );
    } else if (debtData !== undefined && generalCashRegisterData !== undefined && payData !== undefined && cashData !== undefined) {

        return (
            <section className="general__cash-register">
                <div className="content_container">
                    <div className="add-button_container">
                        <ProfitCalculation
                        setCarIsSelected={setCarIsSelected}
                        setSelectedCar={setSelectedCar}
                        selectedTable={selectedTable}
                        setSelectedTable={setSelectedTable}
                        token={token}
                        handleRefetch={handleRefetchCash}
                        />
                    </div>
                    <GeneralCashRegisterGeneralTable
                        generalCashRegisterData={generalCashRegisterData}
                    />
                    <div  className="table-container">
                        <GlobalCashRegisterMainTable
                        selectedCar={selectedCar}
                        debtData={debtData}
                        cashData={cashData}
                        payData={payData}
                        token={token}
                        handleRefetch={handleRefetch}
                        handleRefetchDebt={handleRefetchDebt}
                        selectedTable={selectedTable}
                        carIsSelected={carIsSelected}
                        />
                    </div>
                </div>
            </section>
        );
    }

};

export default GlobalCashRegisterLayout;
