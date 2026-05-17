import { $host } from '../../../http';
import {SalaryType} from "../SalaryData.ts";

export async function getSalaryData(token: string | null){
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getJoinedSalary',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            }
        };
        const salaryData = await $host.request<SalaryType[]>(config);
        return salaryData.data;
    }
}