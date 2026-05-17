export interface SelectionServiceStationType{
    name: string,
    director_name: string,
    director_surname: string,
    address: string,
    login: string,
    password: string,
    email: string,
    date_of_purchase: string,
    day_left: number,
    tariff: string,
    employees: employeesInfo[] | null,
    id: string,
}

export interface employeesInfo{
    employeeName: string,
    employeeSurName: string,
    employeeJobTitle: string,
    employeeNumber: string,
    employeeLogin: string,
    employeePassword: string
}