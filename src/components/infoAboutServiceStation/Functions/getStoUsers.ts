import { $host } from '../../http';
import {UserType} from "../UserType.ts";

export async function getStoUsers(token: string | null, id: number): Promise<UserType[]> {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/users/getBySto',
            params: {
              id: id,
            },
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        try {
            const response = await $host.request<UserType[]>(config);
            return response.data;
        } catch (error) {
            console.error('Не удалось получить данные о сотрудниках:', error);
            throw error;
        }
    }
    throw new Error('Токен отсутствует');
}
