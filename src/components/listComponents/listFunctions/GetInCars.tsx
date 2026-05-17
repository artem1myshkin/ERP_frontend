import { $host } from '../../http';
import { ListType} from "../ListData.ts";

export async function getAllCarsIn(token: string | null): Promise<ListType[]> {
  if (token !== null) {
    const config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: '/cars/getCarsOnList',
      headers: {
        'Authorization': `Bearer ${token.toString()}`
      }
    };
    try {
      const response = await $host.request<ListType[]>(config);
      return response.data;
    } catch (error) {
      console.error('Не удалось получить данные о машинах:', error);
      throw error;
    }
  }
  throw new Error('Токен отсутствует');
}
