type MontlyType = Record<number, number | null>;
export interface T1Type {
    totalRevenue: MontlyType[],
    totalDbr: MontlyType[],
    monthlyCosts: MontlyType[],
    rent: MontlyType[],
    cost: MontlyType[],
}