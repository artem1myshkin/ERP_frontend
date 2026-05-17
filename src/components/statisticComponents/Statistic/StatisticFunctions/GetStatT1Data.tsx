import { $host } from '../../../http';
import {T1Type} from "../StatT1Data.ts";

export async function getT1Data(token: string | null) {

    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getStats',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            },
        };
        const stat1Data = await $host.request<T1Type>(config);
        return stat1Data.data;
    }
}