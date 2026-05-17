import React from 'react';
import Show from "../../img/icons/Show.svg";
import Hide from "../../img/icons/Hide.svg";
import "../../style/listStyles/add__auto.scss";

interface AddAutoProps {
    handleRefetch: () => Promise<void>;
    token: string | null;
    showTable: string;
    setShowTable: React.Dispatch<React.SetStateAction<string>>;
}

const AddAuto: React.FC<AddAutoProps> = ({ showTable, setShowTable }) => {
    const tableName = "Лист";

    return (
        <section className="list__addauto">
            <div className="list__addauto-inner">
                <h3 className="list__addauto-name">{tableName}</h3>
                <div className={`list__addauto-hidding ${showTable === "hide" ? 'visible' : 'hidden'}`}>
                    <a className="list__addauto-hidding__link" onClick={() => setShowTable("show")}>
                        <img className="list__addauto-hidding__img" src={Show} alt="show" />
                    </a>
                    <p className="list__addauto-hidding__text" onClick={() => setShowTable("show")}>
                        Показать общую таблицу
                    </p>
                </div>
                <div className={`list__addauto-hidding ${showTable === "show" ? 'visible' : 'hidden'}`}>
                    <a className="list__addauto-hidding__link" onClick={() => setShowTable("hide")}>
                        <img className="list__addauto-hidding__img" src={Hide} alt="hide" />
                    </a>
                    <p className="list__addauto-hidding__text" onClick={() => setShowTable("hide")}>
                        Скрыть общую таблицу
                    </p>
                </div>
            </div>
            <hr className="list__addauto-line" />
        </section>
    );
}

export default AddAuto;
