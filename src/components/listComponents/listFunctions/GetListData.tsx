import { $host } from '../../http';
import { ListType } from "../ListData.ts";

export async function getListData(token: string | null) {
    if (token === null) {
        // Если токена нет, сразу возвращаем null или выбрасываем ошибку
        console.warn("Токен авторизации отсутствует.");
        return null;
    }

    try {
        const config = {
            method: 'get',
            url: '/summary/getList', // Указываем только относительный путь
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            },
            maxBodyLength: Infinity, // Оставляем, если нужно
        };

        const response = await $host.request<ListType[]>(config);
        console.log(response.data)
        return response.data;

    } catch (error) {
        console.error("Ошибка при получении данных списка:", error);
        throw error; // Перебрасываем ошибку, чтобы вызывающий код мог ее обработать
    }
}