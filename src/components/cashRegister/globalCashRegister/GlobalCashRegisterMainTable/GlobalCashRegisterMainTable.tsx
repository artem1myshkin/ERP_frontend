import React, {useMemo} from 'react';
import { SelectedCarInfoType} from "../GeneralCashRegisterData.ts";
import SelectedCarInfo from "./SelectedCarInfo.tsx";
import {useSpring, animated} from "react-spring";
import {PayTableType} from "../PayTypeData.ts";
import PayTypeTable from "../GlobalCashRegisterDebtTable/PayTypeTable.tsx";
import {DebtDataType} from "../GlobalCashRegisterFunctions/DebtDataType.ts";
import DebtMainTable from "./DebtMainTable.tsx";
import {Column} from "react-table";
import MainTableWithoutClick from "../../../TablesComponents/MainTableWithoutClick.tsx";
import "../../../../style/cashRegisterStyles/globalCash.scss";
import {CashTableType} from "../cashTableType.ts";
import CashTableColumns from "../cashTableColumnsType.ts";

interface GeneralCashRegisterMainTableType {
    debtData: DebtDataType[];
    selectedCar: SelectedCarInfoType;
    carIsSelected: boolean;
    selectedTable: string;
    payData: PayTableType[];
    cashData: CashTableType[];
    token: string | null;
    handleRefetch: () => Promise<void>;
    handleRefetchDebt: () => Promise<void>;
}

const GlobalCashRegisterMainTable: React.FC<GeneralCashRegisterMainTableType> = ({
                                                                                     debtData,
                                                                                     payData,
                                                                                     cashData,
                                                                                     selectedCar,
                                                                                     selectedTable,
                                                                                     carIsSelected,
                                                                                     token ,
                                                                                     handleRefetch,
                                                                                     handleRefetchDebt,
                                                                                 }) => {


    const opacityAnimationSelectedCar = useSpring({
        opacity: carIsSelected ? 1 : 0,
        config: {
            tension: 200,
            friction: 10
        }
    });

    const opacityAnimationDebtTable = useSpring({
        opacity: selectedTable === "debt" ? 1 : 0,
        config: {
            tension: 200,
            friction: 10
        }
    });

    const opacityAnimationPayTable = useSpring({
        opacity: selectedTable === "pay" ? 1 : 0,
        config: {
            tension: 200,
            friction: 10
        }
    });

    const data2: CashTableType[] = useMemo(() => {
        const transformedData = cashData.map(table => ({
            ...table,
            date: table.date === null ? null : table.date?.substring(0, 10),
        }));

        return transformedData;
    }, [cashData]);

    const columns2: Column<CashTableType>[] = useMemo(() => CashTableColumns, []);

    return (
        <div style={{display: "flex"}}>
            {selectedTable === "debt" ?
                <animated.section style={opacityAnimationDebtTable} className="table-container">
                        <DebtMainTable debtData={debtData} handleRefetch={handleRefetchDebt} token={token}/>
                        <MainTableWithoutClick
                        data={data2}
                        columns={columns2}
                        tableName={`debts-and-insurances__short`}/>
                </animated.section>

                : <animated.section style={opacityAnimationPayTable}>
                    <PayTypeTable token={token} handleRefetch={handleRefetch} payTableData={payData}/>
                </animated.section>
            }

            {carIsSelected
                ?
                <animated.div style={opacityAnimationSelectedCar}>
                    <SelectedCarInfo
                        selectedCar={selectedCar}
                    />
                </animated.div>
                :
                <></>
            }
        </div>
    );
}
export default GlobalCashRegisterMainTable;