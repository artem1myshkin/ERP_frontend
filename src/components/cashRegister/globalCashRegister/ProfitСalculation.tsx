import React, {useState} from 'react';
import InfoIcon from "../../../img/icons/CashRegister/info.svg";
import "../../../style/cashRegisterStyles/general-window/profit-calculation.scss"
import {Modal} from "antd";
import ProfitCalculationModal from "../../modalComponents/ProfitCalculationModal.tsx";
import { SelectedCarInfoType} from "./GeneralCashRegisterData.ts";
import Plus from "../../../img/icons/Плюс.svg";

interface ProfitCalculationType {
    setSelectedCar: React.Dispatch<React.SetStateAction<SelectedCarInfoType>>;
    setCarIsSelected: React.Dispatch<React.SetStateAction<boolean>>;
    selectedTable: string;
    setSelectedTable: React.Dispatch<React.SetStateAction<string>>;
    token: string | null;
    handleRefetch: () => Promise<void>;
}


const ProfitCalculation: React.FC<ProfitCalculationType> = ({   selectedTable,
                                                                setSelectedTable,
                                                                token,
                                                                handleRefetch,
}) => {

    const [modal, setModal] = useState<boolean>(false);

    return (
        <div className="profit-calculation">
            <div className="table-container">
                <div className="profit-calculation__inner">

                    <a className="profit-calculation__link" onClick={() => {
                        setSelectedTable("debt");
                    }}>
                        <img src={Plus} alt="plus" className="profit-calculation__link-img"/>
                    </a>
                    <p className={`profit-calculation__text ${selectedTable == "debt" ? 'add__salary-adding__selected' : ''}`}
                       onClick={() => {
                           setSelectedTable("debt");
                       }}>
                        Касса
                    </p>

                    <a className="profit-calculation__link" onClick={() => {
                        setSelectedTable("pay");
                    }}>
                        <img src={Plus} alt="plus" className="profit-calculation__link-img"/>
                    </a>
                    <p className={`profit-calculation__text ${selectedTable == "pay" ? 'add__salary-adding__selected' : ''}`}
                       onClick={() => {
                           setSelectedTable("pay");
                       }}>
                        Выставить способ оплаты
                    </p>

                    <div className="profit-calculation__select-date">
                        <a className="profit-calculation__link" onClick={() => {
                            setModal(true)
                        }}>
                            <img src={InfoIcon} alt="Calendar" className="profit-calculation__link-img"/>
                        </a>
                        <p className="profit-calculation__text" onClick={() => {
                            setModal(true)
                        }}>
                            Взять деньги из кассы
                        </p>
                    </div>
                </div>
                <hr className="profit-calculation__line"/>

                <Modal
                    open={modal}
                    onCancel={() => {
                        setModal(false);
                        return undefined;
                    }}
                    footer={null}
                    closeIcon={false}
                >
                    <ProfitCalculationModal
                        setModal={setModal}
                        token={token}
                        handleRefetch={handleRefetch}
                    />
                </Modal>
            </div>
        </div>
    );
};

export default ProfitCalculation;