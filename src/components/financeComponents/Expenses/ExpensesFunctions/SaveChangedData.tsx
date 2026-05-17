import {ExpensesType} from "../ExpensesData.ts";
import { $host } from '../../../http';

const updateData = async (data: ExpensesType, token: string | null): Promise<void> => {
    if (token !== null) {
        try {
            const config = {
                method: 'put',
                maxBodyLength: Infinity,
                url: '/carCosts/update',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: data
            };
            console.log(token);
            console.log(data);
            const request = await $host.request(config);
            console.log(request);
        } catch (error) {
            throw new Error(`Ошибка при обновлении данных: ${(error as Error).message}`);
        }
    }
};


const saveData = async (formData: ExpensesType,
                        handleRefetch: () => Promise<void>,
                        token: string | null
): Promise<void> => {
    try {
        await updateData(formData, token);
        await handleRefetch();
    } catch (error) {
        console.error("Ошибка при сохранении данных:", error);
    }
}

export default saveData;
