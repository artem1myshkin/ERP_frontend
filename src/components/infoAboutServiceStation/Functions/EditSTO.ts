import {ServiceType} from "../ServiceType.ts";
import { $host } from '../../http';

const updateData = async (changedData: ServiceType, token: string | null): Promise<void> => {
    if (token!==null){
        try{
            const config = {
                method: 'put',
                maxBodyLength: Infinity,
                url: '/sto/update',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: changedData
            };
           const req = await $host.request(config);
           console.log(req);
        } catch (error) {
            throw new Error(`Ошибка при обновлении данных: ${(error as Error).message}`);
        }
    }
};




const saveServiceData = async (formData: ServiceType, handleRefetch: () => Promise<void>, token: string | null): Promise<void> => {
    try {
        await updateData(formData, token);
        await handleRefetch();
    }catch (error) {
        console.error("Ошибка при сохранении данных:", error);
    }
}

export default saveServiceData;
