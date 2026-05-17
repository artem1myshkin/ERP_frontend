import {ChangedPartsType} from "../changedPartsData.ts";
import { $host } from '../../http';

const updateData = async (changedData: ChangedPartsType, token: string | null): Promise<void> => {
    if (token!==null){
        try{
            const config = {
                method: 'put',
                maxBodyLength: Infinity,
                url: '/details/update',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: changedData
            };
            console.log(token);
            console.log("updating...", changedData);
            await $host.request(config);
        } catch (error) {
            throw new Error(`Ошибка при обновлении данных: ${(error as Error).message}`);
        }
    }
};




const saveData = async (formData: ChangedPartsType,  handleRefetch: () => Promise<void>, token: string | null): Promise<void> => {
    try {
        console.log("saving...", formData)
        await updateData(formData, token);
        await handleRefetch();
    }catch (error) {
        console.error("Ошибка при сохранении данных:", error);
    }
}

export default saveData;
