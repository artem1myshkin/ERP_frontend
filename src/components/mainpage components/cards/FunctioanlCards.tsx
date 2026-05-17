import React from 'react';

interface FunctionalCardsProps {
    text: string;
    title: string;
}

const FunctioanlCards: React.FC<FunctionalCardsProps> = ({text, title}) => {
    return (
        <div className="main-page__functional-card">
            <h5 className="main-page__functional-card__title">
                {title}
            </h5>
            <p className="main-page__functional-card__text">
                {text}
            </p>
        </div>
    );
}

export default FunctioanlCards;