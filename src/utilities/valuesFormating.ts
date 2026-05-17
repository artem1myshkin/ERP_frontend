    export const formatCurrency = (value: number | null): string => {
        return value === null || value == 0 || value === undefined ? "" : (value).toLocaleString('ru-RU', {
            maximumFractionDigits: 0,
        });
    };

    export const formatDate = (value: string | null): string => {
        return value === null ? "" : (value).substring(0, 10);
    }