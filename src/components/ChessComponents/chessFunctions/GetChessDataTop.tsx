import { $host } from '../../http';
import {topTableDataProps} from "../chessData.ts";

export async function getChessDataTopTable(token: string | null) {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getTotalSchedule',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            }
        };
        const chessFirstData = await $host.request<topTableDataProps[]>(config);
        return chessFirstData.data;
    }
}