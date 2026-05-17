import React, {useEffect, useState} from 'react';
import { Link as ScrollLink } from "react-scroll";
import { Link as RouterLink } from 'react-router-dom';
import "../../style/mainpage style/header.scss"

const Header: React.FC = () => {

    const [sticky, setSticky] = useState("");

    useEffect(() => {
        console.log("hello");
        window.addEventListener("scroll", isSticky);
        return () => {
            window.removeEventListener("scroll", isSticky);
        };
    }, []);

    const isSticky = () => {
        const scrollTop = window.scrollY;
        const stickyClass = scrollTop >= 100 ? "is-sticky" : "";
        setSticky(stickyClass);
    };

    const classes = `main-page__header ${sticky}`;

    return (
        <header className={classes}>
            <div className="container">
                <div className="main-page__header-inner">
                    <div className="main-page__header-logo">
                        <h2>ReFresh</h2>
                    </div>
                    <nav className="main-page__header-navigation">
                        <ul className="main-page__header-nav">
                            <li className="main-page__header-nav-elem">
                                <ScrollLink
                                    className="main-page__header-nav-link"
                                    activeClass="active"
                                    to="main-page__reductions"
                                    spy={true}
                                    smooth={true}
                                    offset={50}
                                    duration={800}
                                >
                                    Возможности
                                </ScrollLink>
                            </li>
                            <li className="main-page__header-nav-elem">
                                <ScrollLink
                                    className="main-page__header-nav-link"
                                    activeClass="active"
                                    to="main-page__functional"
                                    spy={true}
                                    smooth={true}
                                    offset={50}
                                    duration={800}
                                >
                                    Преимущества
                                </ScrollLink>
                            </li>
                            <li className="main-page__header-nav-elem">
                                <ScrollLink
                                    className="main-page__header-nav-link"
                                    activeClass="active"
                                    to="main-page__causes"
                                    spy={true}
                                    smooth={true}
                                    offset={50}
                                    duration={800}
                                >
                                    Отзывы
                                </ScrollLink>
                            </li>
                            <li className="main-page__header-nav-elem">
                                <ScrollLink
                                    className="main-page__header-nav-link"
                                    activeClass="active"
                                    to="main-page__price"
                                    spy={true}
                                    smooth={true}
                                    offset={50}
                                    duration={800}
                                >
                                    Тарифы
                                </ScrollLink>
                            </li>
                        </ul>
                    </nav>
                    <div className="main-page__header-button">

                        <RouterLink to="/login" className="main-page__header-btn">
                            Войти
                        </RouterLink>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;