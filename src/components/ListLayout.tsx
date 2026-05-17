import React, {SetStateAction, useMemo, useState} from 'react';
import "../style/_global.scss";
import "../style/_vars.scss";
import "../style/listStyles/content_container.scss";
import AddAuto from './listComponents/AddAuto.tsx';
import GeneralValuesTable from './listComponents/GeneralValuesTable/GeneralValuesTable.tsx';
import MainTable from './listComponents/MainTable/MainTable.tsx';
import { getListData } from './listComponents/listFunctions/GetListData.tsx';
import { useQuery } from 'react-query';
import {ListType} from "./listComponents/ListData.ts";
import SkeletonTable from "./TablesComponents/SkeletonTable.tsx";
import {Column} from "react-table";
import {MainTableDataType} from "./listComponents/MainTable/MainTableValues.ts";
import MainTableColumns from "./listComponents/MainTable/MainTableColumns.ts";

interface ListLayoutProps {
    token: string | null;
    setSelectedCar: React.Dispatch<SetStateAction<ListType>>;
}

const ListLayout: React.FC<ListLayoutProps> = ({ token, setSelectedCar }) => {
    const { data: listData, isLoading, isError, refetch } = useQuery("listData", () => getListData(token));
    const [showTable, setShowTable] = useState<string>("show");

    const handleRefetch = async (): Promise<void> => {
        await refetch();
    };

    const initialNewCarState: ListType = {
        id: null,
        version: null,
        user_login: null,
        name: null,
        contacts: null,
        priem: null,
        in_plan: null,
        in_fact: null,
        out_plan: null,
        out_fact: null,
        price: null,
        prepayment: null,
        info: null,
        detail: null,
        details: null,
        status: null,
        pay_type: null,
        costs: null,
        materials: null,
        paint: null,
        employeeSalary: null,
        full_name: null,
        full_in: null,
        full_out: null,
        client_name: null,
        prepayment_paytipe: null,
        is_deleted: null,
        dbr : null,
        employeePay: null,
        profit: null,
        detailStatus: null,
    };

    const skeletonData = Array.from({ length: 30 }, () => ({ ...initialNewCarState }));

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    const columns: Column<MainTableDataType>[] = useMemo(() => MainTableColumns, []);

    if (isLoading) {
        return (
            <div>
                <SkeletonTable
                    data={skeletonData}
                    columns={columns}
                />
            </div>
        );
    } else if (isError) {
        return (
            <div>
                <h1>Ошибка при получении данных</h1>
            </div>
        )
            ;
    } else if (!listData) {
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
                        <AddAuto
                            token={token}
                            handleRefetch={handleRefetch}
                            showTable={showTable}
                            setShowTable={setShowTable}
                        />
                    </div>
                    <div className={`general-table_container ${showTable === "hide" ? 'hidden' : 'shown'}`}>
                        <GeneralValuesTable listData={listData}/>
                    </div>
                    <div>
                        <MainTable
                            setSelectedCar={setSelectedCar}
                            token={token}
                            listData={listData}
                            handleRefetch={handleRefetch}
                            showTable={showTable}
                        />
                    </div>
                </div>
            </div>
        );
    }
}

export default ListLayout;
