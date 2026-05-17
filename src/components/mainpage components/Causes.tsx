import React from 'react';
import "../../style/mainpage style/causes.scss"

const Causes: React.FC = () => {
    return (
        <section className="main-page__causes">
            <div className="container">
                <h1 className="main-page__causes-title title">
                    Зачем нужна ERP-система управления
                    автосервисом <span>ReFresh</span>
                </h1>
            </div>
            <div className="main-page__causes-inner">
                <div className="container">
                    <p className="main-page__causes-text">
                        Эта ERP-система создана мной для таких же как я бизнесменов,
                        сталкаивающимися со схожими проблемами
                    </p>
                    <p className="main-page__causes-text">
                        Знаете ли вы, что до 98% директоров и владельцев автосервисов пользуются какими-то CRM
                        программами, какими-то
                        программами управления автосервиса
                    </p>
                    <p className="main-page__causes-text">
                        В итоге владелец автосервиса имеет массу различных несинхронизированных обрывков, которые
                        теряются, противоречат друг другу и не дают общей картины.
                    </p>
                    <p className="main-page__causes-text">
                        Отсутствует мотивация персонала от конкретных результатов работы, а именно от прибыли. А ведь
                        владелец мотивирован именно на прибыль, и его подчинённые должны быть мотивированы на то же
                        самое.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Causes;