import {WorkPartsType} from "../WorkPartsType.ts";
import { $host } from '../../http';
import React from "react";

const addNewWorkPart = async (
    newWorkPart: WorkPartsType,
    handleRefetch: () => Promise<void>,
    token: string | null,
    setIsNewElement: React.Dispatch<React.SetStateAction<boolean>>,
    setError: React.Dispatch<React.SetStateAction<string | null>>,
    newElementId: number,
    setNewElementId: React.Dispatch<React.SetStateAction<number>>,
    setNewData: React.Dispatch<React.SetStateAction<WorkPartsType>>,
    setFormData:React.Dispatch<React.SetStateAction<WorkPartsType>>,
    initialNewElementState: WorkPartsType,
    setIsSaving: React.Dispatch<React.SetStateAction<boolean>>,
): Promise<void> => {
    if (token !== null) {
        try {
            const config = {
                method: 'post',
                maxBodyLength: Infinity,
                url: '/workDetails/create',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: newWorkPart
            };
            console.log(config);
            console.log(newWorkPart);
            const response = await $host.request(config);
            console.log(response);
            if (response.status === 200) {
                setIsNewElement(false);
                setNewElementId(newElementId + 1);
                setNewData({
                    ...initialNewElementState,
                    id: newElementId + 1,
                });
                setFormData(initialNewElementState);
                setError(null);
                setIsSaving(false);
                await handleRefetch();
            } else {
                console.error("Ошибка при сохранении данных:", response.data);
                setError("Не удалось добавить новую машину.");
            }
            console.log('Server Response:', response.status);
        } catch (error) {
            console.error("Ошибка при сохранении данных:", error);
            setError("Не удалось добавить новую машину.");

        }
    } else {
        setError("Токен авторизации недействителен.");
    }
}

export default addNewWorkPart;
