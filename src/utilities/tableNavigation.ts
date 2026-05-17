import {Row} from "react-table";
import {MainTableDataType} from "../components/partsComponents/MainTable/MainTableValues.ts";
import React from 'react';

export const handleMouseDown = (event: MouseEvent, row: Row<MainTableDataType>,
                                editCells: {rowId: string | null, columnId: string | null}[],
                                newElementId: number,
                                setIsMultipleAdding: React.Dispatch<React.SetStateAction<boolean>>,
                                setEditCells: React.Dispatch<React.SetStateAction<{rowId: string | null, columnId: string | null}[]>>,) => {

        const target = event.target as HTMLElement;
        const rowId = target.getAttribute('data-row-id');
        const columnId = target.getAttribute('data-column-id');
        if (row.original.id === newElementId || row.original.id === null &&
            !editCells.some(cell => cell.rowId === rowId && cell.columnId === columnId)) {
            if (editCells.length > 1) {
                setIsMultipleAdding(true);
            }
            if (rowId && columnId) {
                setEditCells([{rowId, columnId}]);
            }
        } else {
            setEditCells([{rowId: null, columnId: null}]);
        }
    };

    export const handleMouseMove = (event: MouseEvent,
                                    row: Row<MainTableDataType>,
                                    editCells: {rowId: string | null, columnId: string | null}[],
                                    newElementId: number,
                                    setIsMultipleAdding: React.Dispatch<React.SetStateAction<boolean>>,
                                    setEditCells: React.Dispatch<React.SetStateAction<{rowId: string | null, columnId: string | null}[]>>,) => {
        event.preventDefault();
        if (event.buttons === 1 && (row.original.id === newElementId || row.original.id === null)) {
            const target = event.target as HTMLElement;
            const rowId = target.getAttribute('data-row-id');
            const columnId = target.getAttribute('data-column-id');
            if (editCells.length > 1) {
                setIsMultipleAdding(true);
            }
            if (rowId && columnId) {
                setEditCells(prevCells => {
                    const newCells = [...prevCells];
                    if (!newCells.some(cell => cell.rowId === rowId && cell.columnId === columnId) &&
                            !newCells.some(cell => cell.columnId !== columnId)) {
                        newCells.push({ rowId, columnId });
                    }
                    return newCells;
                });
            }
        }
    };
