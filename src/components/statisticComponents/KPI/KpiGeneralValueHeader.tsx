import "../../../style/statisticStyles/kpi-general-values.scss";
import React from "react";

interface ChangeFinanceExpensesProps {
    incomeGross: number;
    baseSalary: number;
    monthYear: string;
    setSalary: React.Dispatch<React.SetStateAction<number>>;
    setGross: React.Dispatch<React.SetStateAction<number>>;
}

const ChangeFinancePage: React.FC<ChangeFinanceExpensesProps> = ({
    incomeGross,
    baseSalary,
    monthYear,
    setSalary,
    setGross
}) => {
    return (
        <div className="change-finance-expenses">
            <div className="table-container">
                <div className="change-finance-expenses__inner">
                    <h3 className="change-finance-expenses__salary">
                        За {monthYear} доход брутто составляет
                    </h3>
                    <input
                        className="change-finance-expenses__input"
                        type="number"
                        value={incomeGross}
                        onChange={(event) => {
                            const newGross = parseFloat(event.target.value); // Получаем новое значение из инпута
                            setGross(isNaN(newGross) ? 0 : newGross); // Обновляем состояние, если значение корректное
                        }}
                    />
                </div>

                <div className="change-finance-expenses__inner">
                    <h3 className="change-finance-expenses__salary">
                        Базовая заработная плата начальника цеха
                    </h3>

                    <input
                        className="change-finance-expenses__input"
                        type="number"
                        value={baseSalary}
                        onChange={(event) => {
                            const newSalary = parseFloat(event.target.value); // Получаем новое значение из инпута
                            setSalary(isNaN(newSalary) ? 0 : newSalary); // Обновляем состояние, если значение корректное
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default ChangeFinancePage;
