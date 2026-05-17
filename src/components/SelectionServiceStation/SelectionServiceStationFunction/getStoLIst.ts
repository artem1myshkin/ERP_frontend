import { $host } from '../../http';
import {StoListType} from "../StoListType.ts";

export async function getStoList(token: string | null): Promise<StoListType> {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/users/getSTO',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        try {
            const response = await $host.request<StoListType>(config);
            return response.data;
        } catch (error) {
            console.error('Не удалось получить данные о сотрудниках:', error);
            throw error;
        }
    }
    throw new Error('Токен отсутствует');
}
