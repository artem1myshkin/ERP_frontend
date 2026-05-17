import React from 'react';

interface StagesElementsProps{
    elementNumber: number;
    elementSpan: string;
    elementText: string;
}
const StagesElements: React.FC<StagesElementsProps> = ({elementNumber, elementText, elementSpan}) => {
    return (
        <div className="main-page__stages-element">
            <div className="main-page__stages-element__number">
                {elementNumber}
            </div>
            <hr/>
            <p className="main-page__stages-element__text">
                <span>{elementSpan}</span>&nbsp;{elementText}
            </p>

        </div>
    );
}

export default StagesElements;