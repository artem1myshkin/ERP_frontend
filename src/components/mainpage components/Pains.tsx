import React from 'react';
import "../../style/mainpage style/pains.scss"
import PainsCards from "./cards/PainsCards.tsx";
import Money from "../../img/icons/PainsIcons/Money.svg"
import Motivation from "../../img/icons/PainsIcons/Motivation.svg"
import Losses from "../../img/icons/PainsIcons/Losses.svg"
import Control from "../../img/icons/PainsIcons/Control.svg"
import Workers from "../../img/icons/PainsIcons/Workers.svg"
import Information from "../../img/icons/PainsIcons/Information.svg"

const Pains: React.FC = () => {
    return (
        <section className="main-page__pains">
            <div className="container">
                <div className="main-page__pains-inner">
                    <h1 className="main-page__pains-title title">
                        Боли владельца<br/>
                        <span>автосервиса</span>
                    </h1>

                    <div className="main-page__pains-cards">
                        <PainsCards
                            src={Money}
                            cardTitle={`Обман`}
                            cardText={`У Вас подозрения, что начальник цеха вас обманывает? Выручка большая, но всё уходит на расходы, а прибыли нет?`}
                        />
                        <PainsCards
                            src={Motivation}
                            cardTitle={`Мотивация`}
                            cardText={`Ваш нач. цеха и запчастист плохо работают, не замотивированы на результат и на проценты от прибыли. `}
                        />
                        <PainsCards
                            src={Losses}
                            cardTitle={`Убытки`}
                            cardText={`Ваш нач. цеха и запчастист получают процент не от прибыли, а от выручки, поэтому могут брать заведомо убыточные машины.`}
                        />
                        <PainsCards
                            src={Control}
                            cardTitle={`Контроль`}
                            cardText={`Вы не можете контролировать каждую из ста машин в цеху за месяц, какие именно проводятся работы по каждой машине`}
                        />
                        <PainsCards
                            src={Workers}
                            cardTitle={`Рабочие`}
                            cardText={`Рабочие слоняются без дела, не понимают за что браться, забывают что ремонтировать надо, но ремонтируют то, что не надо`}
                        />
                        <PainsCards
                            src={Information}
                            cardTitle={`Информация`}
                            cardText={`1С и другие ERP не устраивают, необходимы различные формы и бланки. Невозможность получить  информацию по десяткам показателей`}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Pains;