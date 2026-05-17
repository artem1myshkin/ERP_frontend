import { $host } from '../../../http';
import {GlobalCashRegisterGeneralType} from "../GlobalCashRegisterGeneralTable/GlobalCashRegisterGeneralType.ts";

export async function getGeneralTableData(token: string | null) {
    if (token !== null) {
        const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: '/summary/getTotalCash',
            headers: {
                'Authorization': `Bearer ${token.toString()}`
            }
        };
        const generalListData = await $host.request<GlobalCashRegisterGeneralType>(config);
        return generalListData.data;
    }
}