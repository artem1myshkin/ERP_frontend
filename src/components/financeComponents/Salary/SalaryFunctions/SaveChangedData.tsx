import {ChangedSalaryType} from "../ChangedSalaryData.ts";
import { $host } from '../../../http';

const updateData = async (changedData: ChangedSalaryType, token: string | null): Promise<void> => {
    if (token !== null) {
        try {
            const config = {
                method: 'put',
                maxBodyLength: Infinity,
                url: '/salary/update',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: changedData
            };
            console.log(token);
            await $host.request(config);
        } catch (error) {
            throw new Error(`Ошибка при обновлении данных: ${(error as Error).message}`);
        }
    }
};


const saveData = async (formData: ChangedSalaryType, handleRefetch: () => Promise<void>, token: string | null): Promise<void> => {
    try {
        await updateData(formData, token);
        await handleRefetch();
    } catch (error) {
        console.error("Ошибка при сохранении данных:", error);
    }
}

export default saveData;
