import { $host } from '../http';
import { CarType } from "./CarType.ts";

export async function getAllCars(token: string | null): Promise<CarType[]> {
  if (token !== null) {
    const config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: '/cars/getCarsIn',
      headers: {
        'Authorization': `Bearer ${token.toString()}`
      }
    };
    try {
      const response = await $host.request<CarType[]>(config);
      return response.data;
    } catch (error) {
      console.error('Не удалось получить данные о машинах:', error);
      throw error;
    }
  }
  throw new Error('Токен отсутствует');
}
