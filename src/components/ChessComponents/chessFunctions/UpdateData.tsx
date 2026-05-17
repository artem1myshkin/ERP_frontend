import { $host } from '../../http';
import {WorkSchedule} from "../chessData.ts";

interface ScheduleType {
    id: string | number | null,
    employee_id: number | null,
    work_hour_1: number | null,
    work_hour_2: number | null,
    work_hour_3: number | null,
    work_hour_4: number | null,
    work_hour_5: number | null,
    work_hour_6: number | null,
    work_hour_7: number | null,
    work_hour_8: number | null,
    work_date: string | null,
}

const processData = (
    editCells: { rowId: string | null; columnId: string | null }[],
    editDates: { work_date: string | null; work_hour: string | null; id: string | number | null }[],
    updatedDates: WorkSchedule[],
    selectedId: number | null,
): ScheduleType[] => {
    const processedData: ScheduleType[] = [];
    updatedDates.forEach((update) => {
        const formData: ScheduleType = {
            id: update.id,
            employee_id: update.employee_id,
            work_hour_1: Number(update.work_hour_1?.split(" ")[0]),
            work_hour_2: Number(update.work_hour_2?.split(" ")[0]),
            work_hour_3: Number(update.work_hour_3?.split(" ")[0]),
            work_hour_4: Number(update.work_hour_4?.split(" ")[0]),
            work_hour_5: Number(update.work_hour_5?.split(" ")[0]),
            work_hour_6: Number(update.work_hour_6?.split(" ")[0]),
            work_hour_7: Number(update.work_hour_7?.split(" ")[0]),
            work_hour_8: Number(update.work_hour_8?.split(" ")[0]),
            work_date: update.work_date.substring(0, 10),
        };
        processedData.push(formData);
    });

    editDates.forEach((date, index) => {
        const existingEntryIndex = processedData.findIndex(element => element.work_date === date.work_date);

        if (existingEntryIndex === -1) {
            const formData: ScheduleType = {
                // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
                id: date.id === undefined ? null : date.id,
                employee_id: Number((editCells[index].columnId)?.split("_")[0]),
                work_hour_1: date.work_hour === "10:00" ? selectedId : null,
                work_hour_2: date.work_hour === "11:00" ? selectedId : null,
                work_hour_3: date.work_hour === "12:00" ? selectedId : null,
                work_hour_4: date.work_hour === "13:00" ? selectedId : null,
                work_hour_5: date.work_hour === "15:00" ? selectedId : null,
                work_hour_6: date.work_hour === "16:00" ? selectedId : null,
                work_hour_7: date.work_hour === "17:00" ? selectedId : null,
                work_hour_8: date.work_hour === "18:00" ? selectedId : null,
                work_date: date.work_date,
            };
            processedData.push(formData);
        } else {
            const existingEntry = processedData[existingEntryIndex];
            if (date.work_hour === "10:00") existingEntry.work_hour_1 = selectedId;
            if (date.work_hour === "11:00") existingEntry.work_hour_2 = selectedId;
            if (date.work_hour === "12:00") existingEntry.work_hour_3 = selectedId;
            if (date.work_hour === "13:00") existingEntry.work_hour_4 = selectedId;
            if (date.work_hour === "15:00") existingEntry.work_hour_5 = selectedId;
            if (date.work_hour === "16:00") existingEntry.work_hour_6 = selectedId;
            if (date.work_hour === "17:00") existingEntry.work_hour_7 = selectedId;
            if (date.work_hour === "18:00") existingEntry.work_hour_8 = selectedId;
        }
    });
    console.log(processedData);
    return processedData;
};


const updateData = async (changedData: ScheduleType, token: string | null): Promise<void> => {
    if (token !== null) {
        try {
            const config = {
                method: 'put',
                maxBodyLength: Infinity,
                url: '/workSchedule/update',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: changedData
            };
            await $host.request(config);
        } catch (error) {
            throw new Error(`Ошибка при обновлении данных: ${(error as Error).message}`);
        }
    }
};

const createNewData = async (formData: ScheduleType, token: string | null): Promise<void> => {
    if (token !== null) {
        try {
            const config = {
                method: 'post',
                maxBodyLength: Infinity,
                url: '/workSchedule/create',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.toString()}`
                },
                data: formData
            };
            await $host.request(config);
        } catch (error) {
            throw new Error(`Ошибка при обновлении данных: ${(error as Error).message}`);
        }
    }
};


const saveData = async (
    editCells: { rowId: string | null; columnId: string | null }[],
    editDates: { work_date: string | null; work_hour: string | null; id: string | number | null }[],
    updatedDates: WorkSchedule[],
    token: string | null,
    selectedId: number | null,
): Promise<'success' | 'error'> => {
    try {
        const formDataSchedule: ScheduleType[] = processData(editCells, editDates, updatedDates, selectedId);

        const promises = formDataSchedule.map(schedule => {
            if (schedule.id === null) {
                return createNewData(schedule, token);
            } else {
                return updateData(schedule, token);
            }
        });

        await Promise.all(promises);
        return 'success';
    } catch (error) {
        console.error("[UpdateData] Ошибка при сохранении данных:", error);
        return 'error';
    }
};


export default saveData;
