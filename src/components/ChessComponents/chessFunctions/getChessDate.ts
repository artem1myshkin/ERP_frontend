import { $host } from '../../http';

export async function getChessDate(token: string | null) {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getFirstScheduleDate',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            }
        };
        const chessFirstDate = await $host.request<string>(config);
        const today = new Date();
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        if (chessFirstDate.data === null) return today.toISOString();
        return chessFirstDate.data;
    }
}