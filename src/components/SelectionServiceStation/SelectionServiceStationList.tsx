import React, {SetStateAction} from 'react';
import {useQuery} from "react-query";
import MyServiceStation from "./MyServiceStation.tsx";
import {ServiceType} from "../infoAboutServiceStation/ServiceType.ts";
import {getStoList} from "./SelectionServiceStationFunction/getStoLIst.ts";

interface SelectionServiceStationListType{
    setStoData: React.Dispatch<SetStateAction<ServiceType>>;
    token: string | null,
}

const SelectionServiceStationList: React.FC<SelectionServiceStationListType> = ({token, setStoData}) => {

    const {data: stoListData, } = useQuery("stoListData", () => getStoList(token));

    if (!stoListData) {
        return (
            <p>Не удалось загрузить данные...</p>
        )
    }
    return (
            <section className="selection-service-station-list">
                <div className="table-container">
                    <div
                        style={{display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "60px", marginTop: "30px"}}>
                        {stoListData.sto_id !== 0
                            ?
                                <MyServiceStation token={token} sto_id={stoListData.sto_id} setStoData={setStoData}/>
                            :
                            <></>
                        }

                    </div>
                </div>
            </section>
        );
}

export default SelectionServiceStationList;