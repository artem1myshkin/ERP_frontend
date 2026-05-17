export interface ChangedSalaryCarType {
    id: number | null;
    version: number | null;
    salary_type: string | null;
    car_id: number | null | undefined;
    salary_date: string | null;
    employee_id: number | null;
    earned: number | null | undefined;
    is_deleted: number | null;
}