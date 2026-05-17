import { $host } from '../../../http';
import {CashTableType} from "../cashTableType.ts";

export async function getCashCarData(token: string | null) {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getCashTransactions',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            }
        };
        const data = await $host.request<CashTableType[]>(config);
        return data.data;
    }
}