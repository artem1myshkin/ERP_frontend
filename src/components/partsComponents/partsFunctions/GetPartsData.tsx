import { $host } from '../../http';
import {PartsType} from "../partsData.ts";

let fetchId = 0;

export async function getPartsData(token: string | null, pageParam: number) {

    if (token !== null) {
        const id = ++fetchId;
        const size = pageParam < 70 ? pageParam : 70;
        const ts = new Date().toISOString().slice(11, 23);
        console.log(`[${ts}] Fetch #${id} START | pageParam=${pageParam} | size=${size}`);

        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getDetailsPagination',
            params: {
                pageParam: pageParam < 0 ? 0 : pageParam,
                size: size,
            },
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            },
        };
        const partsData = await $host.request<PartsType[]>(config);
        console.log(`[${new Date().toISOString().slice(11, 23)}] Fetch #${id} END   | received=${partsData.data.length}`);
        return partsData.data;
    }
}
