import React from 'react';
import {Link} from 'react-router-dom';

const TemporaryPageSelectorComponent:React.FC = () => {
    return (
        <nav style={{display: "flex", justifyContent: "center", alignItems: "center", marginTop: "300px"}}>
            <ul style={{listStyle: "none"}}>
                <li style={{marginBottom: "40px"}}>
                    <Link to="/mainpage"
                          style={{color: "#00848C", fontSize: "48px", textDecoration: "underline"}}>MainPage</Link>
                </li>
                <li style={{marginBottom: "40px"}}>
                    <Link to="/list"
                          style={{color: "#00848C", fontSize: "48px", textDecoration: "underline"}}>List</Link>
                </li>
                <li style={{marginBottom: "40px"}}>
                    <Link to="/login"
                          style={{color: "#00848C", fontSize: "48px", textDecoration: "underline"}}>Login</Link>
                </li>
                <li style={{marginBottom: "40px"}}>
                    <Link to="/cashregister"
                          style={{color: "#00848C", fontSize: "48px", textDecoration: "underline"}}>Cash Register</Link>
                </li>
                <li style={{marginBottom: "40px"}}>
                    <Link to="/parts"
                          style={{color: "#00848C", fontSize: "48px", textDecoration: "underline"}}>Parts</Link>
                </li>
                <li style={{marginBottom: "40px"}}>
                    <Link to="/finances"
                          style={{color: "#00848C", fontSize: "48px", textDecoration: "underline"}}>Finances</Link>
                </li>
                <li style={{marginBottom: "40px"}}>
                    <Link to="/selection-service-station"
                          style={{color: "#00848C", fontSize: "48px", textDecoration: "underline"}}>Selection Service
                        Station</Link>
                </li>
                <li style={{marginBottom: "40px"}}>
                    <Link to="/statistics"
                          style={{color: "#00848C", fontSize: "48px", textDecoration: "underline"}}>Statistics</Link>
                </li>
            </ul>
        </nav>
    );
}

export default TemporaryPageSelectorComponent;