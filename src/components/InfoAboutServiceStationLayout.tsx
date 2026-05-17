import React from 'react';
import "../style/infoAboutServiceStation/info-about-service-station.scss"
import InformationAboutTheCurrentTariff from "./infoAboutServiceStation/InformationAboutTheCurrentTariff.tsx";
import EmployeeManagment from "./infoAboutServiceStation/EmployeeManager.tsx";
import GeneralInfoManager from "./infoAboutServiceStation/GeneralInfoManager.tsx";
import {ServiceType} from "./infoAboutServiceStation/ServiceType.ts";

interface InfoAboutServiceStationLayoutType {
    stoData: ServiceType;
    token: string | null;
}



const InfoAboutServiceStationLayout: React.FC<InfoAboutServiceStationLayoutType> = ({token, stoData}) => {
        return (
        <main>
            <div className={"info-about-service-station__row-container"}>
                <div className={"info-about-service-station__column-container"}>
                    <InformationAboutTheCurrentTariff token={token} stoData={stoData}/>
                    <GeneralInfoManager token={token} stoData={stoData}/>
                </div>
                <EmployeeManagment token={token}/>
            </div>
        </main>
    );
}

export default InfoAboutServiceStationLayout;
