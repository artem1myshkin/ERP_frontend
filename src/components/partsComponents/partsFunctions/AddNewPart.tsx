import {NewPartsType} from "../newPartsData.ts";
import { $host } from '../../http';

const addNewParts = async (
    newPart: NewPartsType,
    token: string | null,
): Promise<'success' | 'error'> => {
    if (token === null) return 'error';
    try {
        const config = {
            method: 'post',
            maxBodyLength: Infinity,
            url: '/details/create',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            data: newPart,
        };
        console.log("[AddNewPart] request", newPart);
        const response = await $host.request(config);
        return response.status === 200 ? 'success' : 'error';
    } catch (error) {
        console.error("[AddNewPart] Ошибка при сохранении:", error);
        return 'error';
    }
};

export default addNewParts;
