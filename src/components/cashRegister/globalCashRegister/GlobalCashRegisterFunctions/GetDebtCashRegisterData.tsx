import { $host } from '../../../http';
import {DebtDataType} from "./DebtDataType.ts";

export async function getGeneralListData(token: string | null) {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getDebt',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            }
        };
        const payTypeData = await $host.request<DebtDataType[]>(config);
        return payTypeData.data;
    }
}