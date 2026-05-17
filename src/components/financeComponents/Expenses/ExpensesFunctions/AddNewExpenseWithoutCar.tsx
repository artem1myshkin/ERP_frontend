import { $host } from '../../../http';
import React from "react";
import {ExpensesTypeWithoutCar} from "../ExpensesDataWithoutCar.ts";
import {ExpensesType} from "../ExpensesData.ts";


const addNewExpenseWithoutCar = async (newData: ExpensesTypeWithoutCar,
                                        handleRefetch: () => Promise<void>,
                                        token: string | null,
                                        setIsNewElement: React.Dispatch<React.SetStateAction<boolean>>,
                                        setError: React.Dispatch<React.SetStateAction<string | null>>,
                                        newElementId: number,
                                        setNewElementId: React.Dispatch<React.SetStateAction<number>>,
                                        setNewData: React.Dispatch<React.SetStateAction<ExpensesType>>,
                                        setFormData: React.Dispatch<React.SetStateAction<ExpensesType>>,
                                        initialNewExpenseState: ExpensesType,
                                        setIsSaving: React.Dispatch<React.SetStateAction<boolean>>,
): Promise<void> => {
    if (token !== null) {
        try {
            const config = {
                method: 'post',
                maxBodyLength: Infinity,
                url: '/costs/create',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                data : newData
            };
            console.log(newData)
            const response = await $host.request(config);
            if (response.status === 200) {
                setIsNewElement(false);
                setNewElementId(newElementId + 1);
                setNewData({
                    ...initialNewExpenseState,
                    id: newElementId + 1,
                });
                setFormData(initialNewExpenseState);
                setError(null);
                setIsSaving(false);
                await handleRefetch();
            } else {
                console.error("Ошибка при сохранении данных:", response.data);
                setError("Не удалось добавить новый расход.");
                setIsSaving(false);
            }
        } catch (error) {
            console.error("Ошибка при сохранении данных:", error);
            setError("Не удалось добавить новый расход.");
            setIsSaving(false);
        }
        setIsNewElement(false);
    }
}

export default addNewExpenseWithoutCar;