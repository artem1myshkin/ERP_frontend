import {DetailsType} from "./DetailsType.ts";

export interface OrderActListType {
    car: string | null;
    car_owner: string | null;
    car_owner_contact: string | null;
    details: DetailsType[];
    details_worker: DetailsType[];
    details_length: number | null;
    total_works: number | string | null;
    total_details: number | null;
    total_discount: number | null;
}