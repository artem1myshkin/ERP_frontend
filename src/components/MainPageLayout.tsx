import React from 'react';
import Header from "./mainpage components/Header.tsx";
import Tagline from "./mainpage components/Tagline.tsx";
import About from "./mainpage components/About.tsx";
import Reductions from "./mainpage components/Reductions.tsx";
import Functional from "./mainpage components/Functional.tsx";
import Pains from "./mainpage components/Pains.tsx";
import Causes from "./mainpage components/Causes.tsx";
import Teachers from "./mainpage components/Teachers.tsx";
import Stages from "./mainpage components/Stages.tsx";
import Price from "./mainpage components/Price.tsx";
import Booking from "./mainpage components/Booking.tsx";

const MainPageLayout: React.FC = () => {
    return (
        <main>
            <Header/>
            <Tagline/>
            <About/>
            <Reductions/>
            <Functional/>
            <Pains/>
            <Causes/>
            <Teachers/>
            <Stages/>
            <Price/>
            <Booking/>
        </main>
    );
}

export default MainPageLayout;