import {newListData} from "../newListData.ts";
import { $host } from '../../http';
import React from "react";
import {ListType} from "../ListData.ts";

const addNewCar = async (
    newCar: newListData,
    handleRefetch: () => Promise<void>,
    token: string | null,
    setIsNewCar: React.Dispatch<React.SetStateAction<boolean>>,
    setError: React.Dispatch<React.SetStateAction<string | null>>,
    newCarId: number,
    setNewCarId: React.Dispatch<React.SetStateAction<number>>,
    setNewCar: React.Dispatch<React.SetStateAction<ListType>>,
    setFormData:React.Dispatch<React.SetStateAction<ListType>>,
    initialNewCarState: ListType,
    setIsSaving: React.Dispatch<React.SetStateAction<boolean>>,
): Promise<void> => {
    if (token !== null) {
        try {
            const config = {
                method: 'post',
                maxBodyLength: Infinity,
                url: '/cars/create',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: newCar
            };
            console.log('Request Configuration:', config);
            console.log('Payload Data:', newCar);
            const response = await $host.request(config);
            console.log('Server Response:', response.status);
            if (response.status === 200) {
                setIsNewCar(false);
                setNewCarId(newCarId + 1);
                setNewCar({
                    ...initialNewCarState,
                    id: newCarId + 1,
                });
                setFormData(initialNewCarState);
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

export default addNewCar;
