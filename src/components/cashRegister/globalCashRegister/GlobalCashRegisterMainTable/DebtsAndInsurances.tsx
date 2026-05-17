import React, {useMemo} from 'react';
import {debtsObj, debtsType, GeneralCashRegisterGeneralTableType} from "../GeneralCashRegisterData.ts";
import {Column} from "react-table";
import {GlobalCashRegisterDebtsAndInsurancesColumns} from "./GlobalCashRegisterMainColumns.ts";
import MainTableWithoutClick from "../../../TablesComponents/MainTableWithoutClick.tsx";
import "../../../../style/cashRegisterStyles/general-window/debts-and-insurances.scss"
import "../../../../style/cashRegisterStyles/globalCash.scss";
import {PayTableType} from "../PayTypeData.ts";
import {MainTableDataType} from "../GlobalCashRegisterDebtTable/PayTypeMainValues.ts";
import MainTableCashColumns from "../GlobalCashRegisterDebtTable/CashTypeMainColumns.ts";

interface FirstTableType {
    debtData: debtsType;
    cashData: PayTableType[];
    carIsSelected: boolean;
}

const DebtsAndInsurances: React.FC<FirstTableType> = ({debtData, cashData}) => {
    const debts: debtsObj[] = debtData[0];
    const data: GeneralCashRegisterGeneralTableType[] = useMemo(() => {
        return debts.map((deb) => ({
            car_number: deb.car_number,
            car_name: deb.name,
            debt: deb.debt,
        }));
    }, [debts]);

    const columns: Column<GeneralCashRegisterGeneralTableType>[] = useMemo(() => GlobalCashRegisterDebtsAndInsurancesColumns, []);

    const data2: MainTableDataType[] = useMemo(() => cashData, [cashData]);

    const columns2: Column<MainTableDataType>[] = useMemo(() => MainTableCashColumns, []);


    return (
        <div className="table-container">
            <MainTableWithoutClick
                data={data}
                columns={columns}
                tableName={`debts-and-insurances__short`}
            />
            <MainTableWithoutClick
                data={data2}
                columns={columns2}
                tableName={`debts-and-insurances__short`}/>
        </div>
    );
}

export default DebtsAndInsurances;