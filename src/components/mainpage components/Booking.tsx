import React from 'react';
import "../../style/mainpage style/booking.scss"

const Booking: React.FC = () => {
    return (
        <section className="main-page__booking">
            <div className="container">
                <div className="main-page__booking-inner">
                    <h1 className="main-page__booking-title title">
                        Запишитесь на курс сейчас
                    </h1>
                    <h3 className="main-page__booking-subtitle">
                        Запишитесь на курс, и мы свяжемся с вами <br/>для проведения оплаты
                    </h3>
                    <form className="main-page__booking-form">
                        <div className="main-page__booking-form__name main-page__booking-input">
                            <label>Ваше имя</label>
                            <input type="text" placeholder="Иван Иванов"/>
                        </div>
                        <div className="main-page__booking-form__email main-page__booking-input">
                            <label>Ваш e-mail</label>
                            <input type="email" placeholder="your@mail.com"/>
                        </div>
                        <div className="main-page__booking-form__phone main-page__booking-input">
                            <label>Ваш телефон</label>
                            <input type="text" placeholder="Иван Иванов"/>
                        </div>
                        <div className="main-page__booking-form__btn">
                            <button type="submit" className="main-page__booking-form__button">
                                Записать на курс
                            </button>
                        </div>

                    </form>

                    <p className="main-page__booking-politics">
                        Нажимая кнопку оплаты, вы соглашаетесь с <a>политикой конфиденциальности</a>
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Booking;