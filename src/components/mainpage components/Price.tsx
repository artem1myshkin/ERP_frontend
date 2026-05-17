import React from 'react';
import "../../style/mainpage style/price.scss"

const Price: React.FC = () => {
    return (
        <section className="main-page__price">
            <div className="container">
                <div className="main-page__price-inner">
                    <h1 className="main-page__price-title title">
                        Стоимость обучения на курсе
                    </h1>

                    <div className="main-page__price-info">
                        <div className="main-page__price-left">
                            <h2 className="main-page__price-left__up-title">
                                N руб.
                            </h2>
                            <p className="main-page__price-left__up-text">
                                При оплате всего курса сразу
                            </p>
                            <hr/>
                            <h2 className="main-page__price-left__down-title">
                                N руб. *
                            </h2>
                            <p className="main-page__price-left__down-text">
                                При оплате частями. Оплата совершается раз в месяц путем списания средств.
                            </p>
                        </div>

                        <div className="main-page__price-right">
                            <p className="main-page__price-right__text">
                                * Мы предоставляем кредит от банков Beta Bank и Sun Bank. При оплате частями вы не
                                переплачиваете проценты
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Price;