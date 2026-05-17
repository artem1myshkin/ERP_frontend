import { $host } from '../http';

export async function isValid(token: string | null) {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/verify',
            params: {
                token: token,
            }
        };
        const response = await $host.request(config);
        return response.status === 200;
    }
}