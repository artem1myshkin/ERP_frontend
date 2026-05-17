import { NewPayOutType} from "../NewPayout.ts";
import { $host } from '../../../http';
import React from "react";
import {SalaryType} from "../SalaryData.ts";

const addNewPayout = async (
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
      const newPayout: NewPayOutType = {
            id: newData.id,
            received_type: newData.received_type,
            received_info: newData.salary_type,
            received_date: newData.salary_date,
            employee_id: newData.employee_id,
            amount: newData.amount,
      }
      const config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: '/received/create',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token.toString()}`
        },
        data: newPayout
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

export default addNewPayout;
