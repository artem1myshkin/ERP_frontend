import React from 'react';
import Plus from "../../../img/icons/Плюс.svg"
import "../../../style/partsStyles/add__part.scss"

interface AddExpenseHeaderProps {
    costsType: string
    setCostsType: React.Dispatch<React.SetStateAction<string>>

}

const AddExpenceHeader: React.FC<AddExpenseHeaderProps> = ({costsType, setCostsType}) => {
    return (
        <section className="parts__addparts">
            <div className="table-container">
                <div className="parts__addparts-inner">

                    <div className="parts__addparts-adding">
                        <a className={'parts__addparts-adding__link'}
                        onClick={() => {
                            setCostsType("withoutCar");
                        }}>
                            <img className={"parts__addparts-adding__img"} src={Plus} alt="plus"/>
                        </a>
                        <p className={`parts__addparts-adding__text ${costsType == "withoutCar" ? 'parts__addparts-adding__text-selected': ''}`}
                        onClick={() => {
                            setCostsType("withoutCar");
                        }}>
                            Добавить расход
                        </p>
                        <a className={'parts__addparts-adding__link'}
                        onClick={() => {
                            setCostsType("withCar");
                        }}>
                            <img className={"parts__addparts-adding__img"} src={Plus} alt="plus"/>
                        </a>
                        <p className={`parts__addparts-adding__text  ${costsType == "withCar" ? 'active-name': ''}`}
                        onClick={() => {
                            setCostsType("withCar");
                        }}>
                            Добавить расход по машине
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AddExpenceHeader;