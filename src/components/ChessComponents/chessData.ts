export interface employeeTopTable{
    employee_id: number;
    employee_name: string;
    employee_hours: number;
}


export interface topTableDataProps{
    car_name: string;
    employeeHours: employeeTopTable[];
    totalHours: number;
    difHours: number;
}

export interface WorkSchedule {
    id: number;
    work_date: string;
    employee_id: number;
    work_hour_1: string;
    work_hour_2: string;
    work_hour_3: string;
    work_hour_4: string;
    work_hour_5: string;
    work_hour_6: string;
    work_hour_7: string;
    work_hour_8: string;
}

export interface DownTableDataProps{
    date: string;
    schedule: WorkSchedule[];
}