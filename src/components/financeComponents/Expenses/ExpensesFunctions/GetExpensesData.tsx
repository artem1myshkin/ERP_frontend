import { $host } from '../../../http';
import {ExpensesType} from "../ExpensesData.ts";

export async function getExpensesData(token:string | null){

    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getJoinedCosts',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            }
        };
        const expensesData = await $host.request<ExpensesType[]>(config);
        return expensesData.data;
    }
}