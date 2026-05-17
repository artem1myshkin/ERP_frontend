import { $host } from '../../http';
import {EmployeeType} from "../EmployeeType.ts"

export async function getEmployees(token: string | null): Promise<EmployeeType[]> {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/employees/getAll',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        try {
            const response = await $host.request<EmployeeType[]>(config);
            return response.data;
        } catch (error) {
            console.error('Не удалось получить данные о сотрудниках:', error);
            throw error;
        }
    }
    throw new Error('Токен отсутствует');
}
