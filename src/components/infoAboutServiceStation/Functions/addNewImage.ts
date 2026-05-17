import { $host } from '../../http';

interface UploadResponse {
    message: string;
    id: number;
}

const addNewImg = async (newData: FormData, token: string | null): Promise<number> => {
    if (!token) throw new Error("Токен отсутствует");

    try {
        const response = await $host.post<UploadResponse>(
            "/images/create",
            newData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                    "Authorization": `Bearer ${token}`
                }
            }
        );
        return response.data.id;
    } catch (error) {
        throw new Error(`Ошибка при загрузке изображения: ${(error as Error).message}`);
    }
};

export default addNewImg;
