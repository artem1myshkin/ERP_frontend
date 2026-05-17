import React from 'react';
import "../../style/mainpage style/teachers.scss"
import TeachersCards from "./cards/TeachersCards.tsx";

const Teachers: React.FC = () => {
    return (
        <section className="main-page__teachers">
            <div className="container">
                <div className="main-page__teachers-inner">
                    <h1 className="main-page__teachers-title title">
                        Преподаватели <span>курса</span>
                    </h1>
                    <div className="main-page__teachers-cards">
                        <TeachersCards
                            teacherTitle={`Дмитрий Гула`}
                            teacherText={`Основатель и арт-директор в`}
                            teacherSpan={`LMao`}
                        />
                        <TeachersCards
                            teacherTitle={`Александр Пысларь`}
                            teacherText={`Маркетолог в`}
                            teacherSpan={`DD agency`}
                        />
                        <TeachersCards
                            teacherTitle={`Артём Мышкин`}
                            teacherText={`Data Scientist в`}
                            teacherSpan={`WON`}
                        />
                        <TeachersCards
                            teacherTitle={`Илья Ляшенко`}
                            teacherText={`Маркетолог в`}
                            teacherSpan={`Close Connections`}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Teachers;