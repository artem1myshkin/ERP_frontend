import { $host } from '../../http';
import React from "react";
import {OrderPartsType} from "../OrderPartsType.ts";


const addNewOrderPart = async (newPart: OrderPartsType,
                               handleRefetch: () => Promise<void>,
                               token: string | null,
                               setIsNewPart: React.Dispatch<React.SetStateAction<boolean>>,
                               setError: React.Dispatch<React.SetStateAction<string | null>>,
                               newPartId: number,
                               setNewPartId: React.Dispatch<React.SetStateAction<number>>,
                               setNewPart: React.Dispatch<React.SetStateAction<OrderPartsType>>,
                               setFormData: React.Dispatch<React.SetStateAction<OrderPartsType>>,
                               initialNewPartState: OrderPartsType,
                               setIsSaving: React.Dispatch<React.SetStateAction<boolean>>,
): Promise<void> => {
    if (token !== null) {
        try {
            const config = {
                method: 'post',
                maxBodyLength: Infinity,
                url: '/details/create',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: newPart
            };
            const response = await $host.request(config);
            if (response.status === 200) {
                setIsNewPart(false);
                setNewPartId(newPartId + 1);
                setNewPart({
                    ...initialNewPartState,
                    id: newPartId + 1,
                });
                setFormData(initialNewPartState);
                setError(null);
                setIsSaving(false);
                await handleRefetch();
            } else {
                console.error("Ошибка при сохранении данных:", response.data);
                setError("Не удалось добавить новую запчасть.");
                setIsSaving(false);
            }
        } catch (error) {
            console.error("Ошибка при сохранении данных:", error);
            setError("Не удалось добавить новую запчасть.");
        }
        setIsNewPart(false);

    }else {
        setError("Invalid auth token");
    }
}

export default addNewOrderPart;