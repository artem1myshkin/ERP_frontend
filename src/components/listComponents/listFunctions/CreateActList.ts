import { $host } from '../../http';
import {OrderActListType} from "../OrderActList.ts";

const createActList = async (
    newList: OrderActListType,
    handleRefetch: () => Promise<void>,
    token: string | null,
): Promise<void> => {
    if (token !== null) {
        try {
            const config = {
                method: 'post',
                url: '/order/list',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                data: newList
            };
            const response = await $host.request(config);

            if (response.status === 200) {
                const blob = new Blob([response.data], { type: 'text/html' });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = 'act_details.html';  // Имя файла для загрузки
                link.click();

                URL.revokeObjectURL(link.href);

                await handleRefetch();
            } else {
                console.error("Ошибка при сохранении данных:", response.data);
            }
        } catch (error) {
            console.error("Ошибка при сохранении данных:", error);
        }
    }
}

export default createActList;
