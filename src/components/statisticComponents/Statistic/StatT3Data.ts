export interface T3Type {
    date: string;
    salary: number;
    details: number;
    consumables: number;
    returns: number;
    paint: number;
    marketing: number;
    rent: number;
    taxes: number;
    maintenance: number;
    variable: number;
    const: number;
    income: number;
    id:string;
}

export interface StatData{
    value: string | number  | null;
    row_value: string | number | null;
    january: string | number | null;
    february: string | number | null;
    march: string | number | null;
    april: string | number | null;
    mai: string | number | null;
    june: string | number | null;
    july: string | number | null;
    august: string | number | null;
    sep: string | number | null;
    oct: string | number | null;
    november: string | number | null;
    december: string | number | null;
}