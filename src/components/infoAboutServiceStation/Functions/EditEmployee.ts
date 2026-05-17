import { EmployeeType } from "../EmployeeType.ts";
import { $host } from '../../http';

const updateData = async (changedData: EmployeeType, token: string | null): Promise<void> => {
    if (token !== null) {
        try {
            const config = {
                method: 'put',
                maxBodyLength: Infinity,
                url: '/employees/update',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: changedData
            };
            await $host.request(config);
        } catch (error) {
            throw new Error(`Ошибка при обновлении данных: ${(error as Error).message}`);
        }
    }
};

const saveDataEmployee = async (formData: EmployeeType, handleRefetch: () => Promise<void>, token: string | null): Promise<void> => {
    try {
        await updateData(formData, token);
        await handleRefetch();
    } catch (error) {
        console.error("Ошибка при сохранении данных:", error);
        throw error;
    }
}

export default saveDataEmployee;
