import React, {SetStateAction} from 'react';
import SelectionServiceStationList from "./SelectionServiceStation/SelectionServiceStationList.tsx";
import "../style/selectionServiceStation/selection-service-station-header.scss";
import {ServiceType} from "./infoAboutServiceStation/ServiceType.ts";

interface SelectionServiceStationLayoutType{
    setStoData: React.Dispatch<SetStateAction<ServiceType>>;
    token: string | null,
}

const SelectionServiceStationLayout: React.FC<SelectionServiceStationLayoutType> = ({token, setStoData}) => {
    return(
        <main className="selection-service-station-layout">
            <SelectionServiceStationList token={token} setStoData={setStoData}/>
        </main>
    );
}

export default SelectionServiceStationLayout;
