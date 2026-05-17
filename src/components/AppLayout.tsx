import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import TemporaryPageSelectorComponent from "./TemporaryPageSelectorComponent.tsx";
import ListLayout from "./ListLayout.tsx";
import MainPageLayout from "./MainPageLayout.tsx";
import LoginLayout from "./LoginLayout.tsx";
import PartsLayout from "./PartsLayout.tsx";
import SelectionServiceStationLayout from "./SelectionServiceStationLayout.tsx";
import InfoAboutServiceStationLayout from "./InfoAboutServiceStationLayout.tsx";
import ChessLayout from "./ChessLayout.tsx";
import GlobalCashRegisterLayout from "./GlobalCashRegisterLayout.tsx";
import DailyCashRegisterLayout from "./DailyCashRegisterLayout.tsx";
import StatisticLayout from "./StatisticLayout.tsx";
import KpiLayOut from "./KpiLayOut.tsx";
import SalaryLayout from "./SalaryLayout.tsx";
import ExpensesLayout from "./ExpensesLayout.tsx";
import { isValid } from "./loginComponents/tokenValidation.tsx";
import { ServiceType } from "./infoAboutServiceStation/ServiceType.ts";
import OrderListLayout from "./OrderListLayout.tsx";
import { ListType } from "./listComponents/ListData.ts";
import {useQuery} from "react-query";
import {getEmployees} from "./infoAboutServiceStation/Functions/getEmplpyees.ts";
import {getImage} from "./infoAboutServiceStation/Functions/getImage.ts";
import Header from "./TablesComponents/Header.tsx";
import {routeToPageName} from "../utilities/routePageNameMap.ts";

interface AppRoutesProps {
    token: string | null;
    setToken: React.Dispatch<React.SetStateAction<string | null>>;
    selectedCar: ListType;
    setSelectedCar: React.Dispatch<React.SetStateAction<ListType>>;
    stoData: ServiceType;
    setStoData: React.Dispatch<React.SetStateAction<ServiceType>>;
    inititalState: ServiceType;
    carId: string | null;
}

const AppRoutes: React.FC<AppRoutesProps> = ({
    token, setToken, selectedCar, setSelectedCar,
    stoData, setStoData, inititalState, carId
}) => {
    const location = useLocation();
    const normalizedPath = location.pathname !== "/" ? location.pathname.replace(/\/+$/, "") : location.pathname;
    const pageName = routeToPageName[normalizedPath];

    return (
        <>
            {token && pageName ? (
                <div className="header_container">
                    <Header pageName={pageName} />
                </div>
            ) : null}

            <Routes>
                <Route path="/temporary" element={token ? <TemporaryPageSelectorComponent /> : <Navigate to="/login" />} />
                <Route path="/" element={<MainPageLayout />} />
                <Route path="/list" element={token ? <ListLayout setSelectedCar={setSelectedCar} token={token} /> : <Navigate to="/login" />} />
                <Route path="/login" element={<LoginLayout token={token} setToken={setToken} />} />
                <Route path="/cashregister" element={token ? <GlobalCashRegisterLayout token={token} /> : <Navigate to="/login" />} />
                <Route path="/daily-cashregister" element={token ? <DailyCashRegisterLayout token={token} /> : <Navigate to="/login" />} />
                <Route path="/parts" element={token ? <PartsLayout token={token} /> : <Navigate to="/login" />} />
                <Route path="/salary" element={token ? <SalaryLayout token={token} /> : <Navigate to="/login" />} />
                <Route path="/expenses" element={token ? <ExpensesLayout token={token} /> : <Navigate to="/login" />} />
                <Route path="/selection-service-station" element={token ? <SelectionServiceStationLayout token={token} setStoData={setStoData} /> : <Navigate to="/login" />} />
                <Route path="/info-about-service-station" element={token ? (JSON.stringify(stoData) !== JSON.stringify(inititalState))
                        ? <InfoAboutServiceStationLayout stoData={stoData} token={token} />
                        : <Navigate to="/selection-service-station" />
                    : <Navigate to="/login" />} />
                <Route path="/statistics" element={token ? <StatisticLayout token={token} /> : <Navigate to="/login" />} />
                <Route path="/kpi" element={token ? <KpiLayOut token={token} /> : <Navigate to="/login" />} />
                <Route path="/chess" element={token ? <ChessLayout token={token} /> : <Navigate to="/login" />} />
                <Route path="/order-list" element={token ? <OrderListLayout selectedCarId={selectedCar.id ?? Number(carId)} token={token} /> : <Navigate to="/login" />} />
                <Route path="*" element={token ? <ListLayout setSelectedCar={setSelectedCar} token={token} /> : <Navigate to="/login" />} />
            </Routes>
        </>
    );
};

const AppLayout: React.FC = () => {
    const inititalState: ServiceType = {
        id: 0,
        name: null,
        contacts: null,
        INN: null,
        OGRNIP: null,
        post_index: null,
        address: null,
        website: null,
        sub_date: null,
        hour_price: null,
        paint_k: null,
        repair_k: null,
    };

    const initialNewCarState: ListType = {
        id: null,
        version: null,
        user_login: null,
        name: null,
        contacts: null,
        priem: null,
        in_plan: null,
        in_fact: null,
        out_plan: null,
        out_fact: null,
        price: null,
        prepayment: null,
        info: null,
        detail: null,
        details: null,
        status: null,
        pay_type: null,
        costs: null,
        materials: null,
        paint: null,
        employeeSalary: null,
        full_name: null,
        full_in: null,
        full_out: null,
        client_name: null,
        prepayment_paytipe: null,
        is_deleted: null,
        dbr : null,
        employeePay: null,
        profit: null,
        detailStatus: null,
    };

    const [selectedCar, setSelectedCar] = useState<ListType>(initialNewCarState);
    const [stoData, setStoData] = useState<ServiceType>(inititalState);
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
    const [carId, setCarId] = useState<string | null>(localStorage.getItem('selectedCar'));

    const { data: employees, refetch: refetchEmployees } = useQuery(
        "employeedata",
        () => getEmployees(token),
        { enabled: !!token }
    );

    useEffect(() => {
        const checkTokenValidity = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    const isValidToken = await isValid(token);
                    if (!isValidToken) {
                        localStorage.removeItem('token');
                        setToken(null);
                    }
                } catch (error) {
                    localStorage.removeItem('token');
                    setToken(null);
                }
            }
        };

        void checkTokenValidity();
    }, [token]);

    // Обновление выбранного автомобиля
    useEffect(() => {
        if (selectedCar.id) {
            localStorage.setItem('selectedCar', selectedCar.id.toString());
            setCarId(selectedCar.id.toString());
        }
    }, [selectedCar]);

    // Обновление токена в localStorage
    useEffect(() => {
        if (token) {
            localStorage.setItem('token', token);
            void refetchEmployees();
        } else {
            localStorage.removeItem('token');
        }
    }, [token]);

    const idImageMap = useMemo(() =>
        Array.isArray(employees)
            ? employees.reduce<Record<number, number | null>>((acc, employee) => {
                if (employee.id !== null && employee.image !== null) {
                    acc[employee.id] = employee.image;
                }
                return acc;
            }, {})
            : undefined,
        [employees]
    );

    const { refetch } = useQuery(
        ["employeeImages", idImageMap],
        () => getImage(token, idImageMap),
        {
            enabled: !!token && Array.isArray(employees) && employees.length > 0,
            staleTime: 1000 * 60 * 10,
            cacheTime: 1000 * 60 * 30,
        }
    );

    useEffect(() => {
        if (Array.isArray(employees) && employees.length > 0) {
            void refetch();
        }
    }, [employees]);

    return (
        <BrowserRouter>
            <AppRoutes
                token={token}
                setToken={setToken}
                selectedCar={selectedCar}
                setSelectedCar={setSelectedCar}
                stoData={stoData}
                setStoData={setStoData}
                inititalState={inititalState}
                carId={carId}
            />
        </BrowserRouter>
    );
};

export default AppLayout;
