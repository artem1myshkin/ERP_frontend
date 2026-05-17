export interface ChangedPayoutType {
    id: number | null;
    version: number | null;
    received_type: string | null;
    received_info: string | null;
    received_date: string | null;
    employee_id: number | null;
    amount: number | null | undefined;
    is_deleted: number | null;
}