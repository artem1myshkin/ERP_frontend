import React, { useMemo, useEffect, useState, useRef } from "react";
import { DownTableDataProps, topTableDataProps, WorkSchedule } from "../chessData.ts";
import MainTableForChess from "../../TablesComponents/MainTableForChess.tsx";
import { getAllCarsIn } from "../../listComponents/listFunctions/GetInCars.tsx";


interface DownTableProps {
    handleRefetch: () => Promise<void>;
    firstTableData: topTableDataProps[];
    secondTableData: DownTableDataProps[];
    formattedDate: string;
    token: string | null;
}

type CellData = Record<string, string>;

interface RowData {
    work_date: string;
    hour: string;
    [key: string]: string | number | null;
}

interface CarType {
    id: number;
    name: string;
    car_number: string;
}

const DownTable: React.FC<DownTableProps> = ({
                                                 firstTableData,
                                                 secondTableData,
                                                 token,
                                                 handleRefetch,
                                                 formattedDate,
                                             }) => {
    const [dataConc, setDataConc] = useState<RowData[]>([]);
    const [cars, setCars] = useState<CarType[]>([]);
    const loaderRef = useRef<HTMLDivElement>(null);

    // Загружаем список автомобилей
    useEffect(() => {
        const fetchCars = async () => {
            try {
                const carsData = await getAllCarsIn(token);
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-expect-error
                setCars(carsData);
            } catch (error) {
                console.error("Не удалось получить данные о машинах:", error);
            }
        };
        void fetchCars();
    }, [token]);

    // Формируем колонки таблицы
    const columns = useMemo(() => {
        const employeeMap: CellData = {};
        firstTableData.forEach(car => {
            car.employeeHours.forEach(employee => {
                const key = `${employee.employee_id.toString()}_${employee.employee_name}`;
                employeeMap[key] = employee.employee_name;
            });
        });
        const employeeColumns = Object.keys(employeeMap).map(key => ({
            Header: employeeMap[key],
            accessor: key,
            id: key.split("_")[0],
        }));

        return [
            {
                Header: 'Дата',
                accessor: 'work_date'
            },
            {
                Header: 'Время',
                accessor: 'hour'
            },
            ...employeeColumns,
            {
                Header: '',
                accessor: '__spacer_norm'
            },
            {
                Header: '',
                accessor: '__spacer_diff'
            }
        ];
    }, [firstTableData, cars, token]);

    // Формируем данные таблицы
    const processData = (data: DownTableDataProps[]) => {
        const rows: RowData[] = [];
        const hours = ['10:00', '11:00', '12:00', '13:00', '15:00', '16:00', '17:00', '18:00'];

        data.forEach(({ date, schedule }) => {
            hours.forEach((hour, hourIndex) => {
                // Строка для текущей даты и часа
                const row: RowData = {
                    work_date: date,
                    hour: hour,
                };

                schedule.forEach(work => {
                    const hourValue = work[`work_hour_${(hourIndex + 1).toString()}` as keyof WorkSchedule] as string;
                    const employee = firstTableData
                        .flatMap(car => car.employeeHours)
                        .find(emp => emp.employee_id === work.employee_id);
                    if (work.id){
                        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
                        row[employee ? employee.employee_id : ""] = work.id ?? null;
                    }
                    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
                    if (hourValue !== null) {
                        const employeeKey = employee ? `${employee.employee_id.toString()}_${employee.employee_name}` : null;

                        if (employeeKey) {
                            row[employeeKey as keyof RowData] = hourValue;
                        }
                    }
                });

                // Добавляем строку в итоговый результат
                rows.push(row);
            });
        });

        return rows;
    };

    useEffect(() => {
        setDataConc(processData(secondTableData));
    }, [secondTableData, firstTableData]);

    return (
        <div>
            <MainTableForChess
                data={dataConc}
                columns={columns}
                handleRefetch={handleRefetch}
                token={token}
                formattedDate={formattedDate}
                secondTableData={secondTableData}
            />
            <div ref={loaderRef}></div>
        </div>
    );
};

export default DownTable;
