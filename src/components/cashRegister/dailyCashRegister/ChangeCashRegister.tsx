import React, {useState} from 'react';
import "../../../style/cashRegisterStyles/daily-window/select-date.scss";
import CalendarIcon from "../../../img/icons/CashRegister/date.svg";
import ChooseDate from "../../modalComponents/ChooseDate.tsx";
import {dayInterface} from "../../../interfaces/day.tsx";
import {Modal} from "antd";

interface ChangeCashRegisterProps {
    setDay: React.Dispatch<React.SetStateAction<dayInterface>>;
    handleRefetch: () => Promise<void>;
    setDate:  React.Dispatch<React.SetStateAction<string>>;
    day: dayInterface;
}

const ChangeCashRegister: React.FC<ChangeCashRegisterProps> = ({
                                                                   setDay,
                                                                   handleRefetch,
                                                                   setDate,
                                                                   day
                                                               }) => {

    const [modal, setModal] = useState<boolean>(false);

    return (
        <div className="change-cash-register">
            <div className="table-container">
                <div className="change-cash-register__inner">

                    <div className="change-cash-register__select-date">
                        <a className="change-cash-register__link"
                            onClick={() => {setModal(true)}}
                        >
                            <img src={CalendarIcon} alt="Calendar" className="change-cash-register__link-img"/>
                        </a>
                        <p className="change-cash-register__text">
                            Выбрать дату
                        </p>
                    </div>

                </div>

                <hr className="change-cash-register__line"/>
            </div>
            <Modal
                open={modal}
                onCancel={() => {
                    setModal(false);
                    return undefined;
                }}
                footer={null}
            >
                <ChooseDate
                    setDay={setDay}
                    setModal={setModal}
                    setDate={setDate}
                    handleRefetch={handleRefetch}
                    day={day}
                />
            </Modal>
        </div>
    );
}


export default ChangeCashRegister;