import { $host } from '../../../http';
import {DebtDataType} from "./DebtDataType.ts";

export async function getDebtData(token: string | null) {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getDebt',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            }
        };
        const debtData = await $host.request<DebtDataType[]>(config);
        return debtData.data;
    }
}