import React from 'react';

interface TeachersCardsProps {
    teacherTitle: string;
    teacherText: string;
    teacherSpan: string;
}

const TeachersCards: React.FC<TeachersCardsProps> = ({teacherTitle, teacherText, teacherSpan}) => {
    return (
        <div className="main-page__teachers-card">
            <h5 className="main-page__teachers-card__title">
                {teacherTitle}
            </h5>
            <p className="main-page__teachers-card__text">
                {teacherText} &nbsp;
                <span>
                    <a href="#">
                    {teacherSpan}
                    </a>
                </span>
            </p>
        </div>
    );
}

export default TeachersCards;