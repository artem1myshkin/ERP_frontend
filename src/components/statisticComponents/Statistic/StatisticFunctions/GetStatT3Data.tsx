import { $host } from '../../../http';
import {T3Type} from "../StatT3Data.ts";

export async function getT3Data(token: string | null) {

    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getStatsTable',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            },
        };
        const stat3Data = await $host.request<T3Type[]>(config);
        return stat3Data.data;
    }
}