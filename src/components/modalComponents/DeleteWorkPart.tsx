import React, { useState, useEffect } from 'react';
import { WorkPartsType } from "../OrderList/WorkPartsType.ts";
import saveDataWorkParts from "../OrderList/Functions/saveEditedWorkPart.ts";
import "../../style/modalStyles/addListModal.scss";

interface DeleteWorkPartModalComponentProps {
    modalData: WorkPartsType;
    setModalDelete: React.Dispatch<React.SetStateAction<boolean>>;
    handleRefetch: () => Promise<void>;
    token: string | null;
}

const DeleteWorkPartModalComponent: React.FC<DeleteWorkPartModalComponentProps> = ({
                                                                                modalData,
                                                                                setModalDelete,
                                                                                handleRefetch,
                                                                                token,
                                                                            }) => {
    const [formData, setFormData] = useState<WorkPartsType>(modalData);

    useEffect(() => {
        setFormData(modalData);
    }, [modalData]);

    return (
        <div className="delete-confirm-modal">
            <p className="delete-confirm-modal__question">Вы уверены, что хотите удалить деталь?</p>
            <p className="delete-confirm-modal__entity">{formData.name ?? '—'}</p>

            <div className="delete-confirm-modal__buttons">
                <button
                    onClick={() => {
                        const deletedData = ({ ...formData, is_deleted: 1 });
                        void saveDataWorkParts(deletedData, handleRefetch, token);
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

export default DeleteWorkPartModalComponent;
