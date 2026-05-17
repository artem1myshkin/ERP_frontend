import { $host } from '../../http';
import {OrderPartsType} from "../OrderPartsType.ts";

export async function getPartsOrderData(token: string | null, car_id: number | null) {

    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/details/getByCarId',
            params: {
                id: car_id,
            },
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            },
        };
        const partsData = await $host.request<OrderPartsType[]>(config);
        return partsData.data;
    }
}