import { $host } from '../../../http';
import {DailyType} from "../DailyCashRegisterMainTable/DailyType.ts";


export async function getDailyData(date: string, token: string | null) {
    if (token !== null) {
        const nextDay = new Date(date); // создаем копию текущей даты
        nextDay.setDate(nextDay.getDate() + 1);
        const formattedDate = nextDay.toISOString().split('T')[0];
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: `/summary/getCashPagination?date=${formattedDate}&size=-250`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        const dailyCashRegisterData = await $host.request<DailyType[]>(config);
        console.log(dailyCashRegisterData.data);
        return dailyCashRegisterData.data;
    }
}