import React from 'react';
import "../../style/mainpage style/tagline.scss"
import {Link} from "react-router-dom";
const Tagline: React.FC = () => {
    return (
        <section className="main-page__tagline">
            <h1 className="main-page__tagline-title">
                Управляйте автомобильным<br/>
                бизнесом <span>по-новому</span>
            </h1>
            <Link to="/login" className="main-page__tagline-button">
                Войти
            </Link>
        </section>
    );
}

export default Tagline;