import React, { useState, useEffect } from 'react';
import { ListType } from "../listComponents/ListData.ts";
import saveData from "../listComponents/listFunctions/SaveChangedData.tsx";
import "../../style/modalStyles/addListModal.scss";

interface ReleaseAutoModalComponentProps {
    modalData: ListType;
    setModalDelete: React.Dispatch<React.SetStateAction<boolean>>;
    handleRefetch: () => Promise<void>;
    token: string | null;
}

const DeleteAutoModalComponent: React.FC<ReleaseAutoModalComponentProps> = ({
                                                                                 modalData,
                                                                                 setModalDelete,
                                                                                 handleRefetch,
                                                                                 token,
                                                                             }) => {
    const [formData, setFormData] = useState<ListType>(modalData);

    useEffect(() => {
        setFormData(modalData);
    }, [modalData]);

    return (
        <div className="delete-confirm-modal">
            <p className="delete-confirm-modal__question">Вы уверены, что хотите удалить машину?</p>
            <p className="delete-confirm-modal__entity">{formData.name ?? '—'}</p>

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

export default DeleteAutoModalComponent;
