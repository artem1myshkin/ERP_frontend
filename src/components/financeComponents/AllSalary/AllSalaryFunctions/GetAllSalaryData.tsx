import { $host } from '../../../http';
import {AllSalaryType} from "../AllSalaryData.ts";

export async function getAllSalaryData(token: string | null){
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getTotal',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            }
        };
        const allSalaryData = await $host.request<AllSalaryType[]>(config);
        console.log(allSalaryData.data);
        return allSalaryData.data;
    }
}