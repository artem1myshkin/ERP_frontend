import React, {useState} from 'react';
import "../../style/modalStyles/changeListModal.scss"
import {ListType} from "../listComponents/ListData.ts";
import saveData from "../listComponents/listFunctions/SaveChangedData.tsx";
import {Modal} from "antd";
import ReleaseAutoModalComponent from "./ReleaseAutoModalComponent.tsx";

interface ChangeListModalComponentProps {
    modalData: ListType;
    setModal: React.Dispatch<React.SetStateAction<boolean>>;
    handleRefetch: () => Promise<void>;
    token: string | null
}

const ChangeListModalComponent: React.FC<ChangeListModalComponentProps> = ({modalData, setModal, handleRefetch, token}) => {

    const [modalRelease, setModalRelease] = useState(false);
    const [formData, setFormData] = useState<ListType>(modalData);
    function openModalRelease(){
        setModalRelease(true);
    }

    const handleInputChange = (inputValue: React.ChangeEvent<HTMLInputElement>, field: string): void => {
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
        <div className="change-list-modal">
            <div className="container">
                <div className="change-list-modal__inner">

                    <h2 className="change-list-modal__title">
                        Изменить
                    </h2>

                    <form className="change-list-modal__form">
                        <div className="change-list-modal__form-left">
                            ]
                            <label style={{display: "block"}}>Примечание</label>
                            <input
                                value={formData.info ?? ""}
                                placeholder={modalData.info ?? ""}
                                id="car-price"
                                onChange={(inputValue) => {
                                    handleInputChange(inputValue, "info")
                                }}
                            />

                        </div>

                    </form>

                    <button className="release-the-car-button" onClick={openModalRelease}>Выпустить машину</button>

                    <button onClick={() => {
                        void saveData(formData, handleRefetch, token);
                    }} className="save-the-car-button">Сохранить
                    </button>
                    <button onClick={() => {
                        setModal(false)
                    }} className="cancel-the-changes-button">Отменить
                    </button>
                </div>
                <Modal
                    width={550}
                    open={modalRelease}
                    onCancel={() => {
                        setModalRelease(false);
                        return undefined;
                    }}
                    footer={null}>
                    <ReleaseAutoModalComponent
                        token={token}
                        modalData={formData}
                        setModalRelease={setModalRelease}
                        handleRefetch={handleRefetch}
                    />
                </Modal>
            </div>
        </div>
    );
}

export default ChangeListModalComponent;