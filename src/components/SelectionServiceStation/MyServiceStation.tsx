import React, { SetStateAction } from 'react';
import "../../style/selectionServiceStation/my-service-station.scss";
import { Link } from "react-router-dom";
import { useQuery } from "react-query";
import { getServiceInfo } from "../infoAboutServiceStation/Functions/getServiceInfo.ts";
import {ServiceType} from "../infoAboutServiceStation/ServiceType.ts";

interface AddNewStationType {
    setStoData: React.Dispatch<SetStateAction<ServiceType>>;
    token: string | null;
    sto_id: number;
}

const MyServiceStation: React.FC<AddNewStationType> = ({ token, sto_id, setStoData}) => {
    const { data, isLoading: isLoadingData } = useQuery("dataservice", () => getServiceInfo(token, sto_id));

    if (isLoadingData) {
        return (
            <p>Загрузка...</p>
        );
    }

    if (!data) {
        return (
            <p>Не удалось загрузить данные...</p>
        );
    }

    return (
        <Link
            to="/info-about-service-station"
            className="my-service-station"
            onClick={() => {
                setStoData(data);
            }}
        >
            <div className="my-service-station__inner">
                <h4 className="my-service-station__title">
                    {data.name}
                </h4>
                <p className="my-service-station__date-text">
                    Срок действия подписки:
                </p>
                <p className="my-service-station__date-text">
                    {data.sub_date?.substring(0, 10)} - {data.sub_date ? new Date(new Date(data.sub_date).setFullYear(new Date(data.sub_date).getFullYear() + 1)).toISOString().substring(0, 10) : ''}
                </p>
                <p className="my-service-station__employees">
                    Больше информации
                </p>
            </div>
        </Link>
    );
}

export default MyServiceStation;
