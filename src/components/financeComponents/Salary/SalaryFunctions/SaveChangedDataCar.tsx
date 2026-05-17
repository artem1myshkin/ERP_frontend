import {ChangedSalaryCarType} from "../ChangedSalaryCar.ts";
import { $host } from '../../../http';

const updateDataCar = async (changedData: ChangedSalaryCarType, token: string | null ): Promise<void> => {
    if (token!==null){
      try{
        const config = {
                method: 'put',
                maxBodyLength: Infinity,
                url: '/salaryCars/update',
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




const saveDataCar = async (formData: ChangedSalaryCarType, handleRefetch: () => Promise<void>, token: string | null): Promise<void> => {
    try {
        await updateDataCar(formData, token);
        await handleRefetch();
    }catch (error) {
        console.error("Ошибка при сохранении данных:", error);
    }
}

export default saveDataCar;
