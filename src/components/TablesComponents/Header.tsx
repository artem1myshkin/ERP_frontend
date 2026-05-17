import React from 'react';
import { Link } from 'react-router-dom';
import "../../style/tableStyles/header.scss"
import home from "../../img/icons/home.svg";


interface HeaderType{
    pageName: string;
}

const Header: React.FC<HeaderType> = ({pageName}) => {
    return (
        <header className={`${pageName}__header header`}>
            <div className="table-container">

                <div className={`${pageName}__header-inner header-inner`}>

                    <nav className={`${pageName}__header-navigation header-navigation`} >
                        <ul className={`${pageName}__header-navigation-list header-navigation-list`}>
                            <Link style={{color: "#000000"}} to="/">
                                <h2 className={`list__header-logo header-logo`}>
                                    ERP <span>ReFresh</span>
                                </h2>
                            </Link>
                            <li className={`${pageName}__header-navigation-list__item header-navigation-list__item`}>
                                <Link to="/list" style={pageName == "list" ? {color: "#00848C"} : {}}
                                   className={`${pageName}__header-navigation-list__link header-navigation-list__link`}>
                                    Лист
                                </Link>
                            </li>
                            <li className={`${pageName}__header-navigation-list__item header-navigation-list__item`}>
                                <Link to="/parts" style={pageName == "parts" ? {color: "#00848C"} : {}}
                                   className={`${pageName}__header-navigation-list__link header-navigation-list__link`}>
                                    Запчасти
                                </Link>
                            </li>
                            <li className={`${pageName}__header-navigation-list__item header-navigation-list__item`}>
                                <Link to="/salary" style={pageName == "salary" ? {color: "#00848C"} : {}}
                                   className={`${pageName}__header-navigation-list__link header-navigation-list__link`}>
                                    Зарплаты
                                </Link>
                            </li>
                            <li className={`${pageName}__header-navigation-list__item header-navigation-list__item`}>
                                <Link to="/expenses" style={pageName == "expenses" ? {color: "#00848C"} : {}}
                                   className={`${pageName}__header-navigation-list__link header-navigation-list__link`}>
                                    Расходы
                                </Link>
                            </li>
                            <li className={`${pageName}__header-navigation-list__item header-navigation-list__item`}>
                                <Link to="/cashregister" style={pageName == "cash-register" ? {color: "#00848C"} : {}}
                                   className={`${pageName}__header-navigation-list__link header-navigation-list__link`}>
                                    Касса
                                </Link>
                            </li>
                            <li className={`${pageName}__header-navigation-list__item header-navigation-list__item`}>
                                <Link to="/daily-cashregister"
                                   style={pageName == "daily-cash-register" ? {color: "#00848C"} : {}}
                                   className={`${pageName}__header-navigation-list__link header-navigation-list__link`}>
                                    ДДС
                                </Link>
                            </li>
                            <li className={`${pageName}__header-navigation-list__item header-navigation-list__item`}>
                                <Link to="/chess" style={pageName == "chess" ? {color: "#00848C"} : {}}
                                   className={`${pageName}__header-navigation-list__link header-navigation-list__link`}>
                                    Шахматка
                                </Link>
                            </li>
                            <li className={`${pageName}__header-navigation-list__item header-navigation-list__item`}>
                                <Link to="/statistics" style={pageName == "statistics" ? {color: "#00848C"} : {}}
                                   className={`${pageName}__header-navigation-list__link header-navigation-list__link`}>
                                    PnL
                                </Link>
                            </li>
                            <li className={`${pageName}__header-navigation-list__item header-navigation-list__item`}>
                                <Link to="/kpi" style={pageName == "kpi" ? {color: "#00848C"} : {}}
                                   className={`${pageName}__header-navigation-list__link header-navigation-list__link`}>
                                    KPI
                                </Link>
                            </li>
                            <li className={`${pageName}__header-navigation-list__item header-navigation-list__item`}>
                                <Link to="/selection-service-station"
                                   style={pageName === "selection-service-station" ? {color: "#00848C"} : {}}
                                   className={`${pageName}__header-navigation-list__link header-navigation-list__link header-navigation-list__item--right`}>
                                    <img src={home} alt="Мои СТО" className="header-image"/>
                                    <h2 className={`list__header-logo header-logo`}>Мои СТО</h2>
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    );
}

export default Header;
