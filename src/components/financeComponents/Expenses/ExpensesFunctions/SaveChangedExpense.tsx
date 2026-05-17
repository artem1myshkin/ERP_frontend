import {ExpensesTypeWithoutCar} from "../ExpensesDataWithoutCar.ts";
import { $host } from '../../../http';

const updateDataWithoutCar = async (data: ExpensesTypeWithoutCar, token: string | null): Promise<void> => {
    if (token !== null) {
        try {
            const config = {
                method: 'put',
                maxBodyLength: Infinity,
                url: '/costs/update',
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


const saveDataWithoutCar = async (formData: ExpensesTypeWithoutCar,
                        handleRefetch: () => Promise<void>,
                        token: string | null
): Promise<void> => {
    try {
        await updateDataWithoutCar(formData, token);
        await handleRefetch();
    } catch (error) {
        console.error("Ошибка при сохранении данных:", error);
    }
}

export default saveDataWithoutCar;
