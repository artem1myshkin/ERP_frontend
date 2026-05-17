import React, { useState, useEffect } from 'react';
import { SalaryType } from "../financeComponents/Salary/SalaryData.ts";
import saveData from "../financeComponents/Salary/SalaryFunctions/SaveChangedData.tsx"
import "../../style/modalStyles/addListModal.scss";
import saveDataCar from "../financeComponents/Salary/SalaryFunctions/SaveChangedDataCar.tsx";

interface ReleaseAutoModalComponentProps {
    modalData: SalaryType;
    setModalDelete: React.Dispatch<React.SetStateAction<boolean>>;
    handleRefetch: () => Promise<void>;
    token: string | null;
}

const DeleteSalaryModalComponent: React.FC<ReleaseAutoModalComponentProps> = ({
                                                                                      modalData,
                                                                                      setModalDelete,
                                                                                      handleRefetch,
                                                                                      token,
                                                                                  }) => {
    const [formData, setFormData] = useState<SalaryType>(modalData);

    useEffect(() => {
        setFormData(modalData);
    }, [modalData]);

    return (
        <div className="delete-confirm-modal">
            <p className="delete-confirm-modal__question">Вы уверены, что хотите удалить запись о зарплате?</p>
            <p className="delete-confirm-modal__entity">{formData.full_name ?? '—'}</p>

            <div className="delete-confirm-modal__details">
                {formData.salary_type != null && (
                    <div className="delete-confirm-modal__detail-row">
                        <span className="delete-confirm-modal__detail-label">Описание:</span>
                        <span className="delete-confirm-modal__detail-value">{formData.salary_type}</span>
                    </div>
                )}
                {formData.car_name != null && (
                    <div className="delete-confirm-modal__detail-row">
                        <span className="delete-confirm-modal__detail-label">Машина:</span>
                        <span className="delete-confirm-modal__detail-value">{formData.car_name}</span>
                    </div>
                )}
                {formData.earned != null && (
                    <div className="delete-confirm-modal__detail-row">
                        <span className="delete-confirm-modal__detail-label">Сумма:</span>
                        <span className="delete-confirm-modal__detail-value">{formData.earned}</span>
                    </div>
                )}
                {formData.salary_date != null && (
                    <div className="delete-confirm-modal__detail-row">
                        <span className="delete-confirm-modal__detail-label">Дата:</span>
                        <span className="delete-confirm-modal__detail-value">{formData.salary_date}</span>
                    </div>
                )}
            </div>

            <div className="delete-confirm-modal__buttons">
                <button
                    onClick={() => {
                        const deletedData = ({ ...formData, is_deleted: 1 });
                        if (formData.table_type === "salary") {
                            void saveData(deletedData, handleRefetch, token);
                        } else if (formData.table_type === "salary_cars") {
                            void saveDataCar(deletedData, handleRefetch, token);
                        }
                        setModalDelete(false);
                    }}
                    className="delete-confirm-modal__btn-delete"
                >
                    Удалить
                </button>
                <button
                    onClick={() => { setModalDelete(false); }}
                    className="delete-confirm-modal__btn-cancel"
                >
                    Отменить
                </button>
            </div>
        </div>
    );
};

export default DeleteSalaryModalComponent;
