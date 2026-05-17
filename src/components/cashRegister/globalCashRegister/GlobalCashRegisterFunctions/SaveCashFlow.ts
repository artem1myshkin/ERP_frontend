import { $host } from '../../../http';
import {CashFlowType} from "../cashFlowType.ts";

const addNewCashFlow = async (
    newData: CashFlowType,
    handleRefetch: () => Promise<void>,
    token: string | null,
): Promise<void> => {
    if (token !== null) {
        try {
            const config = {
                method: 'post',
                maxBodyLength: Infinity,
                url: '/cashTransactions/create',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: newData
            };
            console.log("data", newData);
            const response = await $host.request(config);
            console.log("response", response);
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

export default addNewCashFlow;
