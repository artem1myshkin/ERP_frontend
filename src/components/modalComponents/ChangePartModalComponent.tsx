import React, {useEffect, useState} from 'react';
import "../../style/modalStyles/generalChangeModal.scss";
import {PartsType} from "../partsComponents/partsData.ts";
import saveData from "../partsComponents/partsFunctions/SaveChangedData.tsx";
import {CarType} from "../microservises/CarType.ts";
import {getAllCars} from "../microservises/GetCarList.tsx";

interface ChangePartModalComponentProps {
    modalData: PartsType;
    setModal: React.Dispatch<React.SetStateAction<boolean>>;
    handleRefetch: () => Promise<void>;
    token: string | null
}

const ChangePartModalComponent: React.FC<ChangePartModalComponentProps> = ({modalData, setModal, handleRefetch, token}) => {

    const [formData, setFormData] = useState<PartsType>(modalData);
    const [cars, setCars] = useState<CarType[]>([]);
    useEffect(() => {
        const fetchCars = async () => {
            try {
                const carsData = await getAllCars(token);
                setCars(carsData);
            } catch (error) {
                console.error('Не удалось получить данные о машинах:', error);
            }
        };
        void fetchCars();
    }, [token]);

    const handleCarSelectChange = (inputValue: React.ChangeEvent<HTMLSelectElement>): void => {
        const selectedCarId = Number(inputValue.target.value);
        setFormData((prevData) => ({
            ...prevData,
            car_id: selectedCarId
        }));
    };

    const handleInputChangePart = (inputValue: React.ChangeEvent<HTMLInputElement>, field: string): void => {
        let value: number | string | string[] = inputValue.target.value;
        if (!isNaN(Number(value))) {
            value = Number(value);
        }
        setFormData((prevData) => ({
            ...prevData,
            [field]: value
        }));
    };

    return (
        <div className="general-change-modal">
            <div className="container">
                <div className="general-change-modal__inner">

                    <h2 className="general-change-modal__title">
                        Изменить
                    </h2>

                    <form className="general-change-modal__form">

                        <label style={{display: "block"}}>Машина</label>
                        <select
                            onChange={handleCarSelectChange}
                        >
                            <option value="" disabled>Выберите машину</option>
                            {cars.map((car) => (
                                <option key={car.id} value={car.id}>
                                    {car.car_number} - {car.name}
                                </option>
                            ))}
                        </select>

                        <label style={{display: "block"}}>Цена для клиента</label>
                        <input
                            type="number"
                            step="any"
                            value={formData.cost_client === null ? "" : formData.cost_client.toString()}
                            placeholder={modalData.cost_client === null ? "" : modalData.cost_client.toString()}
                            id="client-price"
                            onChange={(inputValue) => {
                                handleInputChangePart(inputValue, "cost_client")
                            }}
                        />

                        <label style={{display: "block"}}>Оплачено</label>
                        <input
                            value={formData.p_date ?? ""}
                            placeholder={modalData.p_date ?? ""}
                            id="pay-date"
                            onChange={(inputValue) => {
                                handleInputChangePart(inputValue, "p_date")
                            }}
                        />

                        <label style={{display: "block"}}>План срок</label>
                        <input
                            value={formData.in_p ?? ""}
                            placeholder={modalData.in_p ?? ""}
                            id="plan-arrival"
                            onChange={(inputValue) => {
                                handleInputChangePart(inputValue, "in_p")
                            }}
                        />

                        <label style={{display: "block"}}>Факт срок</label>
                        <input
                            value={formData.in_f ?? ""}
                            placeholder={modalData.in_f ?? ""}
                            id="fact-arrival"
                            onChange={(inputValue) => {
                                handleInputChangePart(inputValue, "in_f")
                            }}
                        />

                    </form>

                    <button onClick={() => {
                        void saveData(formData, handleRefetch, token);
                    }} className="save-button">Сохранить
                    </button>
                    <button onClick={() => {
                        setModal(false)
                    }} className="cancel-the-changes-button">Отменить
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ChangePartModalComponent;