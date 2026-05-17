import { $host } from '../../http';
import {ServiceType} from "../ServiceType.ts";

export async function getServiceInfo(token: string | null, id: number): Promise<ServiceType> {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/sto/getById',
            params: {
                id: id,
            },
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        try {
            const response = await $host.request<ServiceType>(config);
            return response.data;
        } catch (error) {
            console.error('Не удалось получить данные о сотрудниках:', error);
            throw error;
        }
    }
    throw new Error('Токен отсутствует');
}
