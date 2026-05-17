import React, { useState, useEffect } from 'react';
import saveDataPayout from "../financeComponents/Salary/SalaryFunctions/SaveChangedDataPayout.tsx";
import "../../style/modalStyles/addListModal.scss";
import { SalaryType } from "../financeComponents/Salary/SalaryData.ts";

interface ReleaseAutoModalComponentProps {
    modalData: SalaryType;
    setModalDelete: React.Dispatch<React.SetStateAction<boolean>>;
    handleRefetch: () => Promise<void>;
    token: string | null;
}

const DeletePayoutModalComponent: React.FC<ReleaseAutoModalComponentProps> = ({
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
            <p className="delete-confirm-modal__question">Вы уверены, что хотите удалить выплату?</p>
            <p className="delete-confirm-modal__entity">{formData.full_name ?? '—'}</p>

            <div className="delete-confirm-modal__details">
                {formData.salary_type != null && (
                    <div className="delete-confirm-modal__detail-row">
                        <span className="delete-confirm-modal__detail-label">Описание:</span>
                        <span className="delete-confirm-modal__detail-value">{formData.salary_type}</span>
                    </div>
                )}
                {formData.amount != null && (
                    <div className="delete-confirm-modal__detail-row">
                        <span className="delete-confirm-modal__detail-label">Сумма:</span>
                        <span className="delete-confirm-modal__detail-value">{formData.amount}</span>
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
                        void saveDataPayout(deletedData, handleRefetch, token);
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

export default DeletePayoutModalComponent;
