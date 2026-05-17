import { $host } from '../../../http';
import {KpiType} from "../KpiData.ts";

export async function getKPIData(token: string | null) {

    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/kpi/getAll',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            },
        };
        const kpiData = await $host.request<KpiType[]>(config);
        console.log(kpiData);
        return kpiData.data;
    }
}