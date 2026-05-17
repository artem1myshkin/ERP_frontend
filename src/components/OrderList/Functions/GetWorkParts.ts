import { $host } from '../../http';
import {WorkPartsType} from "../WorkPartsType.ts";

export async function getWorkPartsData(token: string | null, id : number | null) {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/workDetails/getByCar',
            params: {
              id: id,
            },
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            }
        };
        const workPartsData = await $host.request<WorkPartsType[]>(config);
        return workPartsData.data;
    }
}