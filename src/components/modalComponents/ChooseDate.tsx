import React from 'react';
import {Calendar, theme} from 'antd';
import dayjs from 'dayjs';
import 'dayjs/locale/ru';
import locale from "antd/es/date-picker/locale/ru_RU";
import {dayInterface} from "../../interfaces/day.tsx";
import {updateDate} from "../cashRegister/dailyCashRegister/DailyCashRegisterFunctions/UpdateDate.tsx";

dayjs.locale('ru');

interface ChooseDataProps {
    setDay: React.Dispatch<React.SetStateAction<dayInterface>>;
    setModal: React.Dispatch<React.SetStateAction<boolean>>;
    setDate: React.Dispatch<React.SetStateAction<string>>;
    handleRefetch: () => Promise<void>;
    day: dayInterface
}

const ChooseDate: React.FC<ChooseDataProps> = ({
                                                   setDay,
                                                   setModal,
                                                   setDate,
                                                   handleRefetch,
                                                   day
}) => {
    const {token} = theme.useToken();

    const wrapperStyle: React.CSSProperties = {
        display: "flex",
        flexDirection: "column",
        width: 300,
        border: `1px solid ${token.colorBorderSecondary}`,
        borderRadius: token.borderRadiusLG,
        transform: "translateX(80px)",
        marginBottom: "10px"
    };


    return (
        <div style={wrapperStyle}>
            <Calendar
                locale={locale}
                fullscreen={false}
                onSelect={(info) => {
                    setDay({
                        day: info.date(),
                        month: info.month(),
                        year: info.year()
                    })
                }}
            />
            <button
                onClick={() => {
                    updateDate(setModal, setDate, handleRefetch, day).catch((r: unknown) => {console.warn(r)})
                }}
                style={{
                    padding: "5px 30px",
                    border: "none",
                    borderRadius: "5px",
                    backgroundColor: "rgba(11, 255, 6, 0.5)",
                    width: "75%",
                    transform: "translateX(20%)",
                    marginBottom: "10px"
                }}
            >
                Сохранить
            </button>
            <button
                onClick={() => {
                    setModal(false);
                }}
                style={{
                    padding: "5px 30px",
                    border: "none",
                    borderRadius: "5px",
                    backgroundColor: "#F56E6E",
                    width: "75%",
                    transform: "translateX(20%)"
                }}
            >
                Отмена
            </button>
        </div>
    );
};

export default ChooseDate;
