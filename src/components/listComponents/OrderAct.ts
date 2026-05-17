export interface OrderActType {
    car: string | null;
    car_owner: string | null;
    car_owner_contact: string | null;
    work_performed: string | null;
    cost_of_work_and_spare_parts: number | null;
    cost_of_spare_parts_from_the_customer: number | null;
    an_advance_payment_has_been_made: number | null;
}