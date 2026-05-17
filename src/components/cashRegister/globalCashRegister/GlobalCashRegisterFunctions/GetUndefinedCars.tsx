import { $host } from '../../../http';
import {PayTableType} from "../PayTypeData.ts";

export async function getUndefinedCars(token: string | null) {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/cars/getUndefinedCars',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            }
        };
        const payTypeData = await $host.request<PayTableType[]>(config);
        return payTypeData.data;
    }
}