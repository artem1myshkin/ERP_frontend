import {KpiType} from "../KpiData.ts";
import { $host } from '../../../http';

const updateData = async (data: KpiType, token: string | null): Promise<void> => {
    if (token !== null) {
        try {
            const config = {
                method: 'put',
                maxBodyLength: Infinity,
                url: `/kpi/update?id=${data.id}&kpi=${data.fact}`,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: data
            };
            console.log(data);
            const request = await $host.request(config);
            console.log(request);
        } catch (error) {
            throw new Error(`Ошибка при обновлении данных: ${(error as Error).message}`);
        }
    }
};


const saveData = async (formData: KpiType,
                        handleRefetch: () => Promise<void>,
                        token: string | null
): Promise<void> => {
    try {
        await updateData(formData, token);
        await handleRefetch();
    } catch (error) {
        console.error("Ошибка при сохранении данных:", error);
    }
}

export default saveData;
