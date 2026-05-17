import React from 'react';
import "../../style/infoAboutServiceStation/information-about-the-current-tariff.scss";
import {ServiceType} from "./ServiceType.ts";

interface InformationAboutTheCurrentTariffType {
  stoData: ServiceType;
  token: string | null;
}

const InformationAboutTheCurrentTariff: React.FC<InformationAboutTheCurrentTariffType> = ({stoData}) => {
  return (
    <section className="information-about-the-current-tariff">
      <div className="info-container">
        <div className="information-about-the-current-tariff__inner">
          <div className="information-about-the-current-tariff__info">
            <div className="information-about-the-current-tariff__tariff">
              <h5>Тариф</h5>
              <p>Standart</p>
            </div>
            <div className="information-about-the-current-tariff__left">
              <h5>Действует</h5>
              <p>До {stoData.sub_date?.substring(0, 10)}</p>
            </div>
            <div className="information-about-the-current-tariff__users-count">
              <h5>Пользователей</h5>
              <p>4 из 5</p>
            </div>
          </div>
          <p className="information-about-the-current-tariff__settings">
            Настройка тарифа
          </p>
        </div>
      </div>
    </section>


  );
}

export default InformationAboutTheCurrentTariff;
