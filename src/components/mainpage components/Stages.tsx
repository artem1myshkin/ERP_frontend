import React from 'react';
import "../../style/mainpage style/stages.scss"
import StagesElements from "./cards/StagesElements.tsx";

const Stages: React.FC = () => {
    return (
        <section className="main-page__stages">
            <div className="container__large">
                <div className="main-page__stages-inner">
                    <h1 className="main-page__stages-title title">
                        Этапы обучения на <span>курсе</span>
                    </h1>

                    <div className="main-page__stages-elements">
                        <StagesElements
                            elementNumber={1}
                            elementSpan={`Старт.`}
                            elementText={`Вы знакомитесь с преподавателем и сокурсниками и выбираете тему дипломной работы`}
                        />
                        <StagesElements
                            elementNumber={2}
                            elementSpan={`Самостоятельное обучение.`}
                            elementText={`Вы присутствуете на онлайн лекциях и изучаете материал самостоятельно`}
                        />
                        <StagesElements
                            elementNumber={3}
                            elementSpan={`Коммуникация и обратная связь.`}
                            elementText={`Участвуете в обсуждении заданий и консультируетесь с преподавателем`}
                        />
                        <StagesElements
                            elementNumber={4}
                            elementSpan={`Защита диплома и сертификат.`}
                            elementText={`Вы защищаете дипломную работу и получаете сертификат о прохождении курса`}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Stages;