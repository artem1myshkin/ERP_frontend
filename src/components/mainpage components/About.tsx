import React from 'react';
import "../../style/mainpage style/about.scss"

const About:React.FC = () => {
    return (
        <section className="main-page__about">
            <div className="container">
                <div className="main-page__about-inner">
                    <div className="main-page__about-left">
                        <h4 className="main-page__about-left__title">
                            <span>ReFresh</span> - это система управления автосервисов
                        </h4>
                        <p className="main-page__about-left__text">
                            ERP-система (Enterprise Resource Planning) создана мной для таких же, как я, владельцев и
                            директоров СТО и автосервисов.Я успешно развил автосервис 5 лет с нуля до выручки 35 млн. в
                            год.
                        </p>
                    </div>
                    <div className="main-page__about-right">
                        <p className="main-page__about-right__text">
                            Система управления охватывает все области этого бизнеса — от документооборота и
                            заказ-нарядов до контроля за начальником цеха, маркетинговыми мероприятиями с клиентами и
                            финансовой аналитики за все прошлые периоды. Вы получите возможности по систематизации и
                            контролю любых нюансов вашего бизнеса, раздельный доступ для всех допущенных к системе
                            (владелец, компаньоны и инвесторы, директор автосервиса, начальник цеха, запчастист,
                            завскладом и т.д.) и объединения деятельности всех сотрудников в единую систему.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;