import React from 'react';

interface PainsCardsProps{
    src: string;
    cardTitle: string;
    cardText: string;
}
const PainsCards: React.FC<PainsCardsProps> = ({src, cardTitle, cardText}) => {
    return (
        <div className="main-page__pains-card">

            <img alt="icon" src={src}/>

            <h2 className="main-page__pains-card__title">
                {cardTitle}
            </h2>
            <p className="main-page__pains-card__text">
                {cardText}
            </p>
        </div>
    );
}

export default PainsCards;