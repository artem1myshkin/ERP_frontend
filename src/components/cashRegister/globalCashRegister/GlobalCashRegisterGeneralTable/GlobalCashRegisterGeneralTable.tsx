import React, {useMemo} from 'react';
import {GlobalCashRegisterGeneralType} from "./GlobalCashRegisterGeneralType.ts";
import {Column} from "react-table";
import {GlobalCashRegisterGeneralColumns} from "./GlobalCashRegisterGeneralColumns.ts";
import "../../../../style/cashRegisterStyles/general-window/general-table.scss"
import GeneralTable from "../../../TablesComponents/GeneralTable.tsx";


interface GlobalCashRegisterGeneralTable {
    generalCashRegisterData: GlobalCashRegisterGeneralType;
}


const GeneralCashRegisterGeneralTable:React.FC<GlobalCashRegisterGeneralTable> = ({ generalCashRegisterData}) => {



    const data: GlobalCashRegisterGeneralType[] = useMemo(() => {
        return [
            {
                totalIncome: generalCashRegisterData.totalIncome ?? 0,
                totalSalary: generalCashRegisterData.totalSalary ?? 0,
                totalDetails: generalCashRegisterData.totalDetails ?? 0,
                totalCosts: generalCashRegisterData.totalCosts ?? 0,
                safe: generalCashRegisterData.safe ?? 0,
                totalCarDebt: generalCashRegisterData.totalCarDebt ?? 0,
            }
        ];
    }, [generalCashRegisterData]);

    const columns: Column<GlobalCashRegisterGeneralType>[] = useMemo(() => GlobalCashRegisterGeneralColumns, []);

    return(
        <div className="general-cash-register-general-table">
            <div className="table-container">
                <div className="general-cash-register-general-table__inner">

                    <h3 className="general-cash-register-general-table__safe">
                        Итого должно лежать в сейфе:
                        <span>{generalCashRegisterData.safe ?? 0}</span>
                    </h3>
                    <GeneralTable
                        data={data}
                        columns={columns}
                        tableName={`general-cash-register-general-table`}
                    />
                    <h3 className="general-cash-register-general-table__debt">
                        Долг по уже выпущенным автомобилям:
                        <span>{generalCashRegisterData.totalCarDebt}</span>
                    </h3>

                </div>
            </div>
        </div>
    );
};

export default GeneralCashRegisterGeneralTable;