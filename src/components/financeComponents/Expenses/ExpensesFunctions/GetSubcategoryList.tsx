import { $host } from '../../../http';
import { SubcategoryType} from "../SubcategoryType.ts";

export async function getSubcategoryData(token: string | null): Promise<SubcategoryType[]> {
  if (token !== null) {
    const config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: '/summary/getCostCategory',
      headers: {
        'Authorization': `Bearer ${token.toString()}`
      }
    };
    try {
      const response = await $host.request<SubcategoryType[]>(config);
      return response.data;
    } catch (error) {
      console.error('Не удалось получить данные о подкатегориях:', error);
      throw error;
    }
  }
  throw new Error('Токен отсутствует');
}
