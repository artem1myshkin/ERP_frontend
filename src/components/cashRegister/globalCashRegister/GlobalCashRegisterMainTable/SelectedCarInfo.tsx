import React, {useMemo} from 'react';
import {GlobalCashRegisterSelectedCarInfoValues} from "./GlobalCashRegisterMainValues.ts";
import {Column} from "react-table";
import {GeneralMainTableCashRegisterSelectedCarInfoColumns} from "./GlobalCashRegisterMainColumns.ts";
import MainTableWithoutClick from "../../../TablesComponents/MainTableWithoutClick.tsx";
import "../../../../style/cashRegisterStyles/general-window/selected-car-info.scss";
import {SelectedCarInfoType} from "../GeneralCashRegisterData.ts";

interface SelectedCarInfoTypeFunct {
    selectedCar: SelectedCarInfoType;
}

const SelectedCarInfo: React.FC<SelectedCarInfoTypeFunct> = ({selectedCar}) => {
    console.log(selectedCar);
    const data: GlobalCashRegisterSelectedCarInfoValues[] = useMemo(() => {
        return [
            {
                auto: selectedCar.car_name,
                price: selectedCar.price,
                salary: selectedCar.salary,
                spareParts: selectedCar.details,
                coloring: selectedCar.elem,
                expenses: selectedCar.expenses,
                brutto: selectedCar.brutto,
                rent: selectedCar.rent,
                salaryRatio: selectedCar.salaryRatio
            }
        ];
    }, [selectedCar])

    const columns: Column<GlobalCashRegisterSelectedCarInfoValues>[] = useMemo(() => GeneralMainTableCashRegisterSelectedCarInfoColumns, []);


    return (
        <>
            <h3 style={{color: "#ABABAB", textAlign: "center", transform: "translateX(250px)"}}>Расчет прибыльности машины</h3>
            <MainTableWithoutClick
                data={data}
                columns={columns}
                tableName={`selected-car-info`}
            />
        </>
    );
}

export default SelectedCarInfo;