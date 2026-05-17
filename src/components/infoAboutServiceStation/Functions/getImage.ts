import { AxiosRequestConfig, ResponseType } from "axios";
import { $host } from '../../http';

export async function getImage(token: string | null, idImageMap: Record<number, number | null> | undefined): Promise<{ id: number; imageUrl: string | null }[]> {
    if (token === null) {
        throw new Error('Токен отсутствует');
    }

    if (!idImageMap){
        return [];
    }

    const imagePromises = Object.entries(idImageMap).map(async ([id, image]) => {
        if (image !== null) {
            const config: AxiosRequestConfig = {
                method: 'get',
                maxBodyLength: Infinity,
                url: `/images/getById?id=${image.toString()}`,
            headers: {
                    'Authorization': `Bearer ${token}`
            },
            responseType: 'blob' as ResponseType // Указываем тип строго через ResponseType
        };

            try {
                const response = await $host.request(config);

                if (!response.data) {
                    throw new Error(`Получены пустые данные вместо изображения для id ${id}.`);
                }

                // Создаем URL для Blob
                // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                const imageUrl = URL.createObjectURL(response.data);
                return { id: Number(id), imageUrl }; // Возвращаем объект с id и imageUrl
            } catch (error) {
                console.error(`Не удалось получить изображение для id ${id}:`, error);
                return { id: Number(id), imageUrl: null }; // Возвращаем null для imageUrl в случае ошибки
            }
        }
        return { id: Number(id), imageUrl: null }; // Если image равно null, возвращаем null
    });

    // Ждем завершения всех промисов и возвращаем массив результатов
    return Promise.all(imagePromises);
}
