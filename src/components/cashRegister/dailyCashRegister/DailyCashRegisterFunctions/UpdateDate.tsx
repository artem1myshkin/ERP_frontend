import React from "react";
import {dayInterface} from "../../../../interfaces/day.tsx";

export const updateDate = async (
    setModal: React.Dispatch<React.SetStateAction<boolean>>,
    setDate: React.Dispatch<React.SetStateAction<string>>,
    handleRefetch: () => Promise<void>,
    day: dayInterface
) => {
    setDate(`${day.year.toString()}-${((day.month)+1).toString()}-${day.day.toString()}`);
    console.log(`${day.year.toString()}-${((day.month)+1).toString()}-${day.day.toString()}`);
    setModal(false);
    await handleRefetch();
    await handleRefetch();
}