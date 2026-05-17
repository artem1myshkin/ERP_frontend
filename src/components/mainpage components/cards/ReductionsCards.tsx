import React from 'react';

interface ReductionsCardsProps {
    cardText: string;
    spanText: string;
    src: string;
}
const ReductionsCards:React.FC<ReductionsCardsProps> = ({cardText, spanText, src}) => {
    return (
            <div className="main-page__reductions-card">
                <img src={src} alt="icon" className="main-page__reductions-card__img"></img>
                <p className="main-page__reductions-card__text">
                    {cardText}
                    <br/>
                    <span>{spanText}</span>
                </p>
            </div>
    );
}

export default ReductionsCards;