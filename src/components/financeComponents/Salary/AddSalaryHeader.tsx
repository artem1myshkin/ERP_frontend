import React from 'react';
import Plus from "../../../img/icons/Плюс.svg"
import Show from "../../../img/icons/Show.svg"
import Hide from "../../../img/icons/Hide.svg"
import "../../../style/financeStyles/addSalaryHeader.scss"


interface AddSalaryHeaderProps {
    isFinance: string;
    setIsFinance: React.Dispatch<React.SetStateAction<string>>;
}

const AddSalaryHeader : React.FC<AddSalaryHeaderProps>  = ({isFinance, setIsFinance}) => {

    return (
        <section className="add__salary">
            <div className="table-container">
                <div className="add__salary-inner">

                    <div className="add__salary-adding">
                        <a className="add__salary-adding__link" onClick={() => {
                            setIsFinance("salary");
                        }}>
                            <img className={"add__salary-adding__img"} src={Plus} alt="plus"/>
                        </a>
                        <p className={`add__salary-adding__text ${isFinance == "salary" ? 'add__salary-adding__selected': ''}`}
                         onClick={() => {
                            setIsFinance("salary");
                        }}>
                            Добавить З/П
                        </p>
                        <a className="add__salary-adding__link" onClick={() => {
                            setIsFinance("salaryCar");
                        }}>
                            <img className={"add__salary-adding__img"} src={Plus} alt="plus"/>
                        </a>
                        <p className={`add__salary-adding__text ${isFinance == "salaryCar" ? 'add__salary-adding__selected' : ''}`}
                        onClick={() => {
                            setIsFinance("salaryCar");
                        }}>
                            Добавить З/П по машине
                        </p>
                        <a className="add__salary-adding__link" onClick={() => {
                            setIsFinance("payout");
                        }}>
                            <img className={"add__salary-adding__img"} src={Plus} alt="plus"/>
                        </a>
                        <p className={`add__salary-adding__text ${isFinance == "payout" ? 'add__salary-adding__selected' : ''}`}
                           onClick={() => {
                            setIsFinance("payout");
                        }}>
                            Добавить выплату
                        </p>
                    </div>

                    <div className={`add__salary-another__table  ${isFinance !== "allsalary" ? 'visible' : 'hidden'}`}>
                        <a className="add__salary-another__table__link"
                           onClick={() => {
                               setIsFinance("allsalary");
                           }}
                        >
                            <img className={"add__salary-another__table__img"} src={Show} alt="info"/>
                        </a>
                        <p className="add__salary-another__table__text"
                           onClick={() => {
                               setIsFinance("allsalary");
                           }}>
                            Показать сводную таблицу
                        </p>
                    </div>
                    <div className={`add__salary-another__table  ${isFinance === "allsalary" ? 'visible' : 'hidden'}`}>
                        <a className="add__salary-another__table__link"
                           onClick={() => {
                               setIsFinance("salary");
                           }}
                        >
                            <img className={"add__salary-another__table__img"} src={Hide} alt="hideInfo"/>
                        </a>
                        <p className="add__salary-another__table__text"
                           onClick={() => {
                               setIsFinance("salary");
                           }}>
                            Скрыть сводную таблицу
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AddSalaryHeader;