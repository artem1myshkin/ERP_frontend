import {WorkPartsType} from "../WorkPartsType.ts";
import { $host } from '../../http';

const updateData = async (changedData: WorkPartsType, token: string | null): Promise<void> => {
    if (token!==null){
        try{
            const config = {
                method: 'put',
                maxBodyLength: Infinity,
                url: '/workDetails/update',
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




const saveDataWorkParts = async (formData: WorkPartsType, handleRefetch: () => Promise<void>, token: string | null): Promise<void> => {
    try {
        await updateData(formData, token);
        await handleRefetch();
    }catch (error) {
        console.error("Ошибка при сохранении данных:", error);
    }
}

export default saveDataWorkParts;
