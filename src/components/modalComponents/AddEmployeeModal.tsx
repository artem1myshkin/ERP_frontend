import React, {useState} from 'react';
import "../../style/modalStyles/generalAddModal.scss";
import {EmployeeType} from "../infoAboutServiceStation/EmployeeType.ts";

interface AddPartModalComponentProps {
    setModal: React.Dispatch<React.SetStateAction<boolean>>;
    //formData: EmployeeType;
    //setFormData: React.Dispatch<React.SetStateAction<EmployeeType>>;
}

const AddPartModalComponent: React.FC<AddPartModalComponentProps> = ({setModal}) => {
    const newEmployeeState: EmployeeType = {
        full_name: null,
        hire_date: null,
        id: null,
        position: null,
        termination_date: null,
        image: null,
    }

    const [newEmployee, setNewEmployee] = useState<EmployeeType>(newEmployeeState);

    const handleInputChange = (inputValue: React.ChangeEvent<HTMLInputElement>, field: string): void => {
        let value: string | number | null = inputValue.target.value;

        if (value == ""){
            value = null;
        }

        setNewEmployee(prevData => ({
            ...prevData,
            [field]: value
        }));
    };

    return (
        <div className="general-add-modal">
            <div className="container">
                <div className="general-add-modal__inner">
                    <h2 className="general-add-modal__title">
                        Новый сотрудник
                    </h2>
                    <form className="general-add-modal__form">
                        <label style={{display: "block"}}>ФИО</label>
                        <input
                            value={newEmployee.full_name ?? ""}
                            placeholder="Ивано Иван"
                            onChange={(inputValue) => {
                                handleInputChange(inputValue, "full_name");
                            }}
                        />
                    </form>

                    <div className="add-to-list-modal__buttons">
                        <button onClick={() => {
                            setModal(false);
                        }}
                                className="add-the-car-button"
                        >
                            Сохранить
                        </button>
                        <button onClick={() => {
                            setModal(false);
                        }} className="cancel-the-add-tos-button">
                            Отменить
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddPartModalComponent;