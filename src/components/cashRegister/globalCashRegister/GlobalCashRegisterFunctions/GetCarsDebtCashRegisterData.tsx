import { $host } from '../../../http';
import {debtsType} from "../GeneralCashRegisterData.ts";

export async function getGeneralDebtCarsListData(token: string | null) {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getValue',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            }
        };
        const generalDebtCarsListData = await $host.request<debtsType>(config);
        console.log(generalDebtCarsListData.data);
        return generalDebtCarsListData.data;
    }
}