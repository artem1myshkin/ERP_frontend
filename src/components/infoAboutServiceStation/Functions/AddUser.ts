import {UserType} from "../UserType.ts";
import { $host } from '../../http';

const saveNewUser = async (newData: UserType, token: string | null): Promise<void> => {
    if (token!==null){
        try{
            const config = {
                method: 'post',
                maxBodyLength: Infinity,
                url: '/users/create',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: newData
            };
            console.log(newData)
            await $host.request(config);
        } catch (error) {
            throw new Error(`Ошибка при обновлении данных: ${(error as Error).message}`);
        }
    }
};

export default saveNewUser;