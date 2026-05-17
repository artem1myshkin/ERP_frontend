import {ChangedPayoutType} from "../ChangedPayoutType.ts";
import { $host } from '../../../http';
import {SalaryType} from "../SalaryData.ts";

const updateDataPayout = async (changedData: ChangedPayoutType, token: string | null ): Promise<void> => {
    if (token!==null){
      try{
          console.log(changedData);
        const config = {
                method: 'put',
                maxBodyLength: Infinity,
                url: '/received/update',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: changedData
            };
            console.log(config);
            await $host.request(config);
    } catch (error) {
        throw new Error(`Ошибка при обновлении данных: ${(error as Error).message}`);
    }
    }
};




const saveDataPayout = async (formData: SalaryType, handleRefetch: () => Promise<void>, token: string | null): Promise<void> => {
    try {
        console.log(formData);
        const changedData: ChangedPayoutType = {
            id: formData.id,
            version: formData.version,
            received_type: formData.received_type,
            received_info: formData.salary_type,
            received_date: formData.salary_date,
            employee_id: formData.employee_id,
            amount: formData.amount,
            is_deleted: formData.is_deleted,
        }
        await updateDataPayout(changedData, token);
        await handleRefetch();
    }catch (error) {
        console.error("Ошибка при сохранении данных:", error);
    }
}

export default saveDataPayout;
