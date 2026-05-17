import { $host } from '../../../http';
import {NewPayOutType} from "../../../financeComponents/Salary/NewPayout.ts";

const addNewPayoutCash = async (
                                    newData: NewPayOutType,
                                    handleRefetch: () => Promise<void>,
                                    token: string | null,
): Promise<void> => {
  if (token !== null) {
    try {
      const config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: '/received/create',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token.toString()}`
        },
        data: newData
      };
            const response = await $host.request(config);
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

export default addNewPayoutCash;
