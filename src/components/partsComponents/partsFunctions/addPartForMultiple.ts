import { $host } from '../../http';
import {NewPartsMultipleType} from "../newPartsMultipleData.ts";

const addNewPartsMultiple = async (
    newPart: NewPartsMultipleType,
    token: string | null,
): Promise<'success' | 'error'> => {
    if (token === null) return 'error';
    try {
        const config = {
            method: 'post',
            maxBodyLength: Infinity,
            url: '/details/createCount',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            data: newPart,
        };
        console.log("[AddNewPartsMultiple] request", newPart);
        const response = await $host.request(config);
        return response.status === 200 ? 'success' : 'error';
    } catch (error) {
        console.error("[AddNewPartsMultiple] Ошибка при сохранении:", error);
        return 'error';
    }
};

export default addNewPartsMultiple;
