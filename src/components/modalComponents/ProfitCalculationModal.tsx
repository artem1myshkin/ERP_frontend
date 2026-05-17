import React, {useState} from 'react';
import "../../style/modalStyles/profitCalculationModal.scss";
import {CashFlowType} from "../cashRegister/globalCashRegister/cashFlowType.ts";
import addNewCashFlow from "../cashRegister/globalCashRegister/GlobalCashRegisterFunctions/SaveCashFlow.ts";

interface ProfitCalculationModalType {
    setModal: React.Dispatch<React.SetStateAction<boolean>>;
    token: string | null;
    handleRefetch: () => Promise<void>;
}

const ProfitCalculationModal: React.FC<ProfitCalculationModalType> = ({setModal,token, handleRefetch}) => {
    const CashFlowState: CashFlowType = {
        withdrawal: null,
        info: null,
    }
    const [newCashFlow, setNewCashFlow] = useState<CashFlowType>(CashFlowState);


    const handleInputAddExpense = (inputValue: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>, field: string): void => {
        const value: number | string | string[] = inputValue.target.value;
        setNewCashFlow((prevData) => ({
            ...prevData,
            [field]: value
        }));
    };

    return (
        <div className="profit-calculation-modal">
            <div className="profit-calculation-modal__inner">
                <div className="profit-calculation-modal__title-inner">
                    <h2 className={`profit-calculation-modal__title`}>Взять деньги из кассы</h2>
                </div>
                <div className="profit-calculation-modal__form">

                    <label style={{display: "block"}}>Описание</label>
                    <input
                        value={newCashFlow.info ?? ""}
                        onChange={(inputValue) => {
                            handleInputAddExpense(inputValue, "info")
                        }}
                    />

                    <label style={{display: "block"}}>Сумма</label>
                    <input
                        type={"number"}
                        value={newCashFlow.withdrawal ?? ""}
                        onChange={(inputValue) => {
                            handleInputAddExpense(inputValue, "withdrawal")
                        }}
                    />

                </div>

                <div className="profit-calculation-modal__buttons">
                    <button onClick={() => {
                        void addNewCashFlow(newCashFlow, handleRefetch, token);
                        setNewCashFlow(CashFlowState);
                        setModal(false);
                    }} className="add-the-car-button">Взять
                    </button>
                    <button onClick={() => {
                        setModal(false);
                    }} className="cancel-the-add-tos-button">Отменить
                    </button>
                </div>

            </div>
        </div>
    );
};

export default ProfitCalculationModal;