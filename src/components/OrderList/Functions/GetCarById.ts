import { $host } from '../../http';
import {ListType} from "../../listComponents/ListData.ts";

export async function getCarById(token: string | null, car_id: number | null) {

    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/cars/getById',
            params: {
                id: car_id,
            },
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            },
        };
        const carData = await $host.request<ListType>(config);
        return carData.data;
    }
}