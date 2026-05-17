import {NewSalaryType} from "../NewSalaryData.ts";
import { $host } from '../../../http';
import React from "react";
import {SalaryType} from "../SalaryData.ts";

const addNewSalary = async (
                                    newData: SalaryType,
                                    handleRefetch: () => Promise<void>,
                                    token: string | null,
                                    setIsNewElement: React.Dispatch<React.SetStateAction<boolean>>,
                                    setError: React.Dispatch<React.SetStateAction<string | null>>,
                                    newElementId: number,
                                    setNewElementId: React.Dispatch<React.SetStateAction<number>>,
                                    setNewData: React.Dispatch<React.SetStateAction<SalaryType>>,
                                    setFormData: React.Dispatch<React.SetStateAction<SalaryType>>,
                                    initialNewElementState: SalaryType,
                                    setIsSaving: React.Dispatch<React.SetStateAction<boolean>>,
): Promise<void> => {
    if (token !== null) {
        try {
            const newSalary: NewSalaryType = {
                    id: newData.id,
                    salary_type: newData.salary_type,
                    salary_date: newData.salary_date,
                    employee_id: newData.employee_id,
                    earned: newData.earned,
            }
            const config = {
                method: 'post',
                maxBodyLength: Infinity,
                url: '/salary/create',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: newSalary
            };
            const response = await $host.request(config);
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
                setError("Заполните обязательные поля.");
                setIsSaving(false);
            }
        } catch (error) {
            console.error("Ошибка при сохранении данных:", error);
            setError("Заполните обязательные поля.");
            setIsSaving(false);
        }
        setIsNewElement(false);
    }
}

export default addNewSalary;
