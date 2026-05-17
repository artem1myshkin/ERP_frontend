import { $host } from '../../http';
import {SalaryOrderType} from "../SalaryOrderType.ts";

export async function getSalaryByCarId(token: string | null, car_id: number | null) {

    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getSalaryByCarId',
            params: {
                id: car_id,
            },
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            },
        };
        const salaryData = await $host.request<SalaryOrderType[]>(config);
        console.log("salary", salaryData.data)
        return salaryData.data;
    }
}