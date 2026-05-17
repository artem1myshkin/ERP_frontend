import React, { useState, useEffect } from 'react';
import { ListType } from "../listComponents/ListData.ts";
import saveData from "../listComponents/listFunctions/SaveChangedData.tsx";
import "../../style/modalStyles/addListModal.scss";

interface ReleaseAutoModalComponentProps {
    modalData: ListType;
    setModalRelease: React.Dispatch<React.SetStateAction<boolean>>;
    handleRefetch: () => Promise<void>;
    token: string | null;
}

const SetPrepaymentTypeModalComponent: React.FC<ReleaseAutoModalComponentProps> = ({
                                                                                 modalData,
                                                                                 setModalRelease,
                                                                                 handleRefetch,
                                                                                 token,
                                                                             }) => {
    const [formData, setFormData] = useState<ListType>(modalData);

    useEffect(() => {
        setFormData(modalData);
    }, [modalData]);

    const handleInputChange = (
        inputValue: React.ChangeEvent<HTMLSelectElement>,
        field: string
    ): void => {
        let value: number | string | string[] = inputValue.target.value;
        if (!isNaN(Number(value))) {
            value = Number(value);
        }
        setFormData((prevData) => ({
            ...prevData,
            [field]: value,
        }));
    };

    return (
        <div className="add-to-list-modal">
            <div className="container">
                <div className="add-to-list-modal__inner">
                    <h2 className="add-to-list-modal__title">
                        Тип предоплаты для машины {formData.name}
                    </h2>

                    <form className="add-to-list-modal__form">
                        <label style={{ display: "block" }}>
                            Выберите способ предоплаты
                        </label>
                        <select
                            value={formData.prepayment_paytipe ?? ""}
                            onChange={(inputValue) => {
                                handleInputChange(inputValue, "prepayment_paytipe");
                            }}
                        >
                            <option value="" disabled>
                                Выберите способ
                            </option>
                            <option value="нал">нал</option>
                            <option value="безнал">безнал</option>
                        </select>
                    </form>

                    <div className="add-to-list-modal__buttons">
                        <button
                            onClick={() => {
                                console.log("saving some data ", formData.prepayment, " ", formData.prepayment_paytipe);
                                void saveData(formData, handleRefetch, token);
                                setModalRelease(false);
                            }}
                            className="create-the-car-button"
                        >
                            Сохранить
                        </button>
                        <button
                            onClick={() => {
                                setModalRelease(false);
                            }}
                            className="cancel-the-add-tos-button"
                        >
                            Отменить
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SetPrepaymentTypeModalComponent;
