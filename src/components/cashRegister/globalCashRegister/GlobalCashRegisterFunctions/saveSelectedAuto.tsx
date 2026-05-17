import { $host } from '../../../http';
import {paramsOfCars, SelectedCarInfoType} from "../GeneralCashRegisterData.ts";
import React from "react";

export async function saveSelectedAuto(token: string | null,
                                       setSelectedCar: React.Dispatch<React.SetStateAction<SelectedCarInfoType>>,
                                       setModal: React.Dispatch<React.SetStateAction<boolean>>,
                                       setCarIsSelected: React.Dispatch<React.SetStateAction<boolean>>,
                                       newSelectedCar: SelectedCarInfoType
                                       ) {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getValue',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            },
            params: {
                price: newSelectedCar.price,
                salary: newSelectedCar.salary,
                details: newSelectedCar.details,
                elem: newSelectedCar.elem
            }
        };
        const req = await $host.request<paramsOfCars>(config);
        newSelectedCar.expenses = req.data.costs ?? "0";
        newSelectedCar.brutto = req.data.income ?? "0";
        newSelectedCar.rent = req.data.rent ?? "0";
        newSelectedCar.salaryRatio = req.data.coef ?? "0";
        setSelectedCar(newSelectedCar);
        setModal(false);
        setCarIsSelected(true);
    }
}