import { $host } from '../../http';

interface CarUpdateSource {
    id: number | null;
    car_number?: string | null;
    name: string | null;
    client_name: string | null;
    contacts: string | null;
    in_plan?: string | null;
    in_fact?: string | null;
    out_plan?: string | null;
    out_fact?: string | null;
    price: number | null;
    paint?: number | null;
    prepayment: number | null;
    info: string | null;
    pay_type: string | null;
    priem?: string | null;
    detail?: boolean | null;
    is_deleted?: number | boolean | null;
    prepayment_paytipe?: string | null;
}

interface CarUpdatePayload {
    id: number | null;
    car_number: string | null;
    name: string | null;
    client_name: string | null;
    contacts: string | null;
    in_plan: string | null;
    in_fact: string | null;
    out_plan: string | null;
    out_fact: string | null;
    price: number | null;
    paint: number | null;
    prepayment: number | null;
    info: string | null;
    pay_type: string | null;
    priem: string | null;
    detail: boolean | null;
    is_deleted: number | boolean | null;
    prepayment_paytipe: string | null;
}

function normalizeDate(value: string | null): string | null {
    if (!value) {
        return null;
    }

    const trimmed = value.trim();
    const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (isoMatch) {
        return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;
    }

    const ruMatch = trimmed.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    if (ruMatch) {
        return `${ruMatch[3]}-${ruMatch[2]}-${ruMatch[1]}`;
    }

    return trimmed;
}

function toUpdatePayload(formData: CarUpdateSource): CarUpdatePayload {
    return {
        id: formData.id,
        car_number: formData.car_number ?? null,
        name: formData.name,
        client_name: formData.client_name,
        contacts: formData.contacts,
        in_plan: normalizeDate(formData.in_plan ?? null),
        in_fact: normalizeDate(formData.in_fact ?? null),
        out_plan: normalizeDate(formData.out_plan ?? null),
        out_fact: normalizeDate(formData.out_fact ?? null),
        price: formData.price,
        paint: formData.paint ?? null,
        prepayment: formData.prepayment,
        info: formData.info,
        pay_type: formData.pay_type,
        priem: formData.priem ?? null,
        detail: formData.detail ?? null,
        is_deleted: formData.is_deleted ?? null,
        prepayment_paytipe: formData.prepayment_paytipe ?? null,
    };
}

const updateData = async (changedData: CarUpdatePayload, token: string | null): Promise<void> => {
    if (token === null) {
        return;
    }

    try {
        await $host.request({
            method: 'put',
            maxBodyLength: Infinity,
            url: '/cars/update',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            data: changedData,
        });
    } catch (error) {
        throw new Error(`Ошибка при обновлении данных: ${(error as Error).message}`);
    }
};

const saveData = async (
    formData: CarUpdateSource,
    handleRefetch: () => Promise<void>,
    token: string | null,
): Promise<void> => {
    try {
        await updateData(toUpdatePayload(formData), token);
        await handleRefetch();
    } catch (error) {
        console.error("Ошибка при сохранении данных:", error);
    }
};

export default saveData;
