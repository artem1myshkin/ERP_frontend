export interface ChangedSalaryType {
    id: number | null;
    version: number | null;
    salary_type: string | null;
    salary_date: string | null;
    employee_id: number | null;
    earned: number | null | undefined;
    is_deleted: number | null;
}