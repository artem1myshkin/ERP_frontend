import { $host } from '../../http';

export async function getInitialParam(token: string | null) {

    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/details/getMaxId',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            },
        };
        const pageParam = await $host.request<number>(config);
        return pageParam.data;
    }
}