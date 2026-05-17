import {DetailsType2} from "./DetailsType2.ts";
import {PriceType} from "./PricesType.ts";
import {EmployeesSalaryType} from "../OrderList/EmployeesSalaryType.ts";

export interface OrderOutfitType {
    car: string | null;
    car_owner: string | null;
    car_owner_contact: string | null;
    details: DetailsType2[];
    prices: PriceType;
    employees: EmployeesSalaryType[];
}