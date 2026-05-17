import React, { useState, useEffect } from 'react';
import { ExpensesType } from "../financeComponents/Expenses/ExpensesData.ts";
import saveData from "../financeComponents/Expenses/ExpensesFunctions/SaveChangedData.tsx"
import "../../style/modalStyles/addListModal.scss";

interface ReleaseAutoModalComponentProps {
    modalData: ExpensesType;
    setModalDelete: React.Dispatch<React.SetStateAction<boolean>>;
    handleRefetch: () => Promise<void>;
    token: string | null;
}

const DeleteCarExpenseModalComponent: React.FC<ReleaseAutoModalComponentProps> = ({
                                                                                   modalData,
                                                                                   setModalDelete,
                                                                                   handleRefetch,
                                                                                   token,
                                                                               }) => {
    const [formData, setFormData] = useState<ExpensesType>(modalData);

    useEffect(() => {
        setFormData(modalData);
    }, [modalData]);

    return (
        <div className="delete-confirm-modal">
            <p className="delete-confirm-modal__question">Вы уверены, что хотите удалить расход?</p>
            <p className="delete-confirm-modal__entity">{formData.category ?? '—'}</p>

            <div className="delete-confirm-modal__details">
                {formData.expense_type != null && (
                    <div className="delete-confirm-modal__detail-row">
                        <span className="delete-confirm-modal__detail-label">Подкатегория:</span>
                        <span className="delete-confirm-modal__detail-value">{formData.expense_type}</span>
                    </div>
                )}
                {formData.car_name != null && (
                    <div className="delete-confirm-modal__detail-row">
                        <span className="delete-confirm-modal__detail-label">Машина:</span>
                        <span className="delete-confirm-modal__detail-value">{formData.car_name}</span>
                    </div>
                )}
                {formData.cost != null && (
                    <div className="delete-confirm-modal__detail-row">
                        <span className="delete-confirm-modal__detail-label">Сумма:</span>
                        <span className="delete-confirm-modal__detail-value">{formData.cost}</span>
                    </div>
                )}
                {formData.payment_date != null && (
                    <div className="delete-confirm-modal__detail-row">
                        <span className="delete-confirm-modal__detail-label">Дата:</span>
                        <span className="delete-confirm-modal__detail-value">{formData.payment_date}</span>
                    </div>
                )}
            </div>

            <div className="delete-confirm-modal__buttons">
                <button
                    onClick={() => {
                        const deletedData = ({ ...formData, is_deleted: 1 });
                        void saveData(deletedData, handleRefetch, token);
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

export default DeleteCarExpenseModalComponent;
