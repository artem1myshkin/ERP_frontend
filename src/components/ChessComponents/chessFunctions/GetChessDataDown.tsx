import { $host } from '../../http';
import { DownTableDataProps } from "../chessData.ts";

export async function getChessDataDownTable(token: string | null, date: string | undefined) {
    if (!token || !date) return;

    const targetDate = new Date(date);
    targetDate.setDate(targetDate.getDate() - 15);

    const shiftedDate = targetDate.toISOString().split("T")[0];

    const config = {
        method: 'get',
        maxBodyLength: Infinity,
        url: `/summary/getSchedulePagination`,
        params: {
            date: shiftedDate,
            size: 30,
        },
        headers: {
            'Authorization': `Bearer ${token}`
        }
    };

    const chessSecondData = await $host.request<DownTableDataProps[]>(config);
    return chessSecondData.data;
}
