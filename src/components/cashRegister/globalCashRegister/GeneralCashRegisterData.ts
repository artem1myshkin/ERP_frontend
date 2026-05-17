
export interface debtsObj{
    car_number: string;
    debt: string;
    full_name: string;
    name: string;
}

export interface GeneralCashRegisterGeneralTableType{
    car_number: string;
    car_name: string;
    debt: string;
}

export interface paramsOfCars{
    coef: null | string;
    costs: null | string;
    income: null | string;
    rent: null | string;
}

export interface SelectedCarInfoType{
    car_name: string
    price: string;
    salary: string;
    details: string;
    elem: string;
    expenses: string;
    brutto: string;
    rent: string;
    salaryRatio: string;
}


export type debtsType = (debtsObj[] & number)[];