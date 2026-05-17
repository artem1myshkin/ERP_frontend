import { $host } from '../../../http';
import {ExpensesDataWithCar} from "../../../financeComponents/Expenses/ExpensesDataWithCar.ts";

const addNewExpenseWithCarCash = async (newData: ExpensesDataWithCar,
                                    handleRefetch: () => Promise<void>,
                                    token: string | null,
): Promise<void> => {
    if (token !== null) {
        try {
            const config = {
                method: 'post',
                maxBodyLength: Infinity,
                url: '/carCosts/create',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                data : newData
            }
            const config2 = {
                method: 'post',
                maxBodyLength: Infinity,
                url: 'api/costs/create',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                data : newData
            }
            const response = newData.car_id === null || newData.car_id == 0 ? await $host.request(config2) : await $host.request(config);
            if (response.status === 200) {
                await handleRefetch();
            } else {
                console.error("Ошибка при сохранении данных:", response.data);
            }
        } catch (error) {
            console.error("Ошибка при сохранении данных:", error);
        }
    }
}

export default addNewExpenseWithCarCash;