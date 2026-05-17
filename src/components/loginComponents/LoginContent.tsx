import React from 'react';
import "../../style/loginStyles/login-content.scss"

const LoginContent: React.FC = () => {
    return (
        <div className="login-content">
            <div className="login-content__inner">
                <div className="login-content__text">
                    <h1 className="login-content__title">ReFresh</h1>
                    <h3 className="login-content__subtitle">Лучшая ERP-система<br/> для управления автосервисом</h3>
                    <p className="login-content__subtext">Рекомендуемое <span>разрешение</span> экрана<br/>1920
                        / 1080</p>
                </div>
            </div>
        </div>
    );
}

export default LoginContent;