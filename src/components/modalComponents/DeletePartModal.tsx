import React, { useState, useEffect } from 'react';
import saveData from "../partsComponents/partsFunctions/SaveChangedData.tsx"
import "../../style/modalStyles/addListModal.scss";
import { PartsType } from "../partsComponents/partsData.ts";

interface ReleaseAutoModalComponentProps {
    modalData: PartsType;
    setModalDelete: React.Dispatch<React.SetStateAction<boolean>>;
    handleRefetch: () => Promise<void>;
    token: string | null;
}

const DeletePartModalComponent: React.FC<ReleaseAutoModalComponentProps> = ({
                                                                                modalData,
                                                                                setModalDelete,
                                                                                handleRefetch,
                                                                                token,
                                                                            }) => {
    const [formData, setFormData] = useState<PartsType>(modalData);

    useEffect(() => {
        setFormData(modalData);
    }, [modalData]);

    return (
        <div className="delete-confirm-modal">
            <p className="delete-confirm-modal__question">Вы уверены, что хотите удалить запчасть?</p>
            <p className="delete-confirm-modal__entity">{formData.name ?? '—'}</p>

            {(formData.car_name ?? formData.price) != null && (
                <div className="delete-confirm-modal__details">
                    {formData.car_name != null && (
                        <div className="delete-confirm-modal__detail-row">
                            <span className="delete-confirm-modal__detail-label">Машина:</span>
                            <span className="delete-confirm-modal__detail-value">{formData.car_name}</span>
                        </div>
                    )}
                    {formData.price != null && (
                        <div className="delete-confirm-modal__detail-row">
                            <span className="delete-confirm-modal__detail-label">Цена:</span>
                            <span className="delete-confirm-modal__detail-value">{formData.price}</span>
                        </div>
                    )}
                    {formData.p_date != null && (
                        <div className="delete-confirm-modal__detail-row">
                            <span className="delete-confirm-modal__detail-label">Дата:</span>
                            <span className="delete-confirm-modal__detail-value">{formData.p_date}</span>
                        </div>
                    )}
                </div>
            )}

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

export default DeletePartModalComponent;
