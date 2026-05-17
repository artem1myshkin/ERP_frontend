import React from 'react';
import Show from "../../img/icons/Show.svg";
import Hide from "../../img/icons/Hide.svg";
import "../../style/chessStyles/chessControl.scss";

interface AddAutoProps {
    showTable: string;
    setShowTable: React.Dispatch<React.SetStateAction<string>>;
}

const ChessControl: React.FC<AddAutoProps> = ({ showTable, setShowTable }) => {
    const tableName = "Шахматка";

    return (
        <section className="chess-control">
            <div className="chess-control-inner">
                <h3 className="chess-control-name">{tableName}</h3>
                <div className={`chess-control-hidding ${showTable === "hide" ? 'visible' : 'hidden'}`}>
                    <a className="chess-control-hidding__link" onClick={() => setShowTable("show")}>
                        <img className="chess-control-hidding__img" src={Show} alt="show" />
                    </a>
                    <p className="chess-control-hidding__text" onClick={() => setShowTable("show")}>
                        Показать таблицу норма-часов
                    </p>
                </div>
                <div className={`chess-control-hidding ${showTable === "show" ? 'visible' : 'hidden'}`}>
                    <a className="chess-control-hidding__link" onClick={() => setShowTable("hide")}>
                        <img className="chess-control-hidding__img" src={Hide} alt="hide" />
                    </a>
                    <p className="chess-control-hidding__text" onClick={() => setShowTable("hide")}>
                        Скрыть таблицу норма-часов
                    </p>
                </div>
            </div>
            <hr className="chess-control-line" />
        </section>
    );
}

export default ChessControl;
