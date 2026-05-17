import React from 'react';
import LoginForm from "./loginComponents/LoginForm.tsx";
import LoginContent from "./loginComponents/LoginContent.tsx";

interface LoginLayoutProps{
    token: string | null;
    setToken: React.Dispatch<React.SetStateAction<string | null>>
}

const LoginLayout: React.FC<LoginLayoutProps> = ({token, setToken}) => {
    return (
        <section className="login" style={{display: "flex"}}>
            <LoginForm token={token} setToken={setToken}/>
            <LoginContent/>
        </section>
    );
}

export default LoginLayout;