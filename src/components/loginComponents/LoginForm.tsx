import React, { useState } from 'react';
import "../../style/loginStyles/login-form.scss";
import axios from "axios";
import { $host } from '../http';
import {useNavigate} from "react-router";
import {useSpring, animated} from "react-spring";

interface LoginFormProps{
    token: string | null;
    setToken: React.Dispatch<React.SetStateAction<string | null>>
}

interface LoginResponse {
    token: string;
}

type ProblemKeys = 'An error occurred: [object Object]';


const problems: Record<ProblemKeys, string> = {
    'An error occurred: [object Object]': 'Неправильно указан логин или пароль'
};




const LoginForm: React.FC<LoginFormProps> = ({token, setToken}) => {
    const [login, setLogin] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [error, setError] = useState<string | null>(null);
    const nav = useNavigate();

    const handleLogin = async (event: React.FormEvent) => {
        event.preventDefault();
        console.log('Login form submitted');
        console.log('Login:', login);
        console.log('Password:', password);

        //const apiUrl: string = process.env.REACT_APP_API_URL ?? "";

        const url =  '/login';

        console.log('Request URL:', url);

        try {
            const config = {
            method: 'get',
            maxBodyLength: Infinity,
            url: url,
            params: {
                    login: encodeURIComponent(login),
                    password: encodeURIComponent(password),
                },
            headers: {
                    'Content-Type': 'application/json',
                },
        }

            const response = await $host.request<LoginResponse>(config);

            console.log('Response received', response);


            if (response.status === 200) {
                const data = response.data;
                const token = data.token;
                setToken(token);
                setError(null); // Очистка ошибки при успешном входе
                console.log('Logged in with token:', token);
                nav("/list");
            } else {
                const errorMessage = `Login failed: ${response.status.toString()} ${response.statusText}`;
                setError(errorMessage);
                console.error(error);
            }
        } catch (error: unknown) {
            let errorMessage: string;

            if (axios.isAxiosError(error)) {
                if (error.response) {
                    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
                    errorMessage = `An error occurred: ${error.response.data}`;
                } else {
                    errorMessage = `An error occurred: ${error.message}`;
                }
            } else if (error instanceof Error) {
                errorMessage = `An error occurred: ${error.message}`;
            } else {
                errorMessage = 'An unknown error occurred';
            }

            setError(errorMessage);
            console.error(error);
        }
    };

    console.log(token);

    const errorOpacity = useSpring({
        opacity: error ? 1 : 0,
        config: {
            tension: 200,
            friction: 20
        }
    });

    return (
        <div className="login-form">
            <div className="login-form__inner">
                <h4 className="login-form__logo">
                    ReFresh
                </h4>
                <div className="login-form__form-inner">
                    <h2 className="login-form__title">
                        Вход в систему
                    </h2>
                    {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
                    <form className="login-form__form" onSubmit={handleLogin}>
                        <label className="login-form__label">Введите логин:</label>
                        <input
                            type="text"
                            className="login-form__input"
                            value={login}
                            onChange={(e) => {setLogin(e.target.value)}}
                        />

                        <label className="login-form__label">Введите пароль:</label>
                        <input
                            type="password"
                            className="login-form__input"
                            value={password}
                            onChange={(e) => {setPassword(e.target.value)}}
                        />

                        <button type="submit" className="login-form__button">
                            НАЧАТЬ
                        </button>
                        {error && <animated.p style={errorOpacity} className="login-form__error">{problems[error as ProblemKeys]}</animated.p>}
                    </form>
                </div>
            </div>
        </div>
    );
}

export default LoginForm;
