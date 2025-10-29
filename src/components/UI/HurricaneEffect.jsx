import React from "react";
import "./WeatherEffects.css";

const HurricaneEffect = () => {
    const winds = Array.from({ length: 50 }, (_, i) => <div key={i} className="hurricane-wind" style={{ "--i": i }} />);
    const rains = Array.from({ length: 100 }, (_, i) => <div key={i} className="hurricane-rain" style={{ "--i": i }} />);
    const lightning = Array.from({ length: 10 }, (_, i) => <div key={i} className="hurricane-lightning" style={{ "--i": i }} />);
    return (
        <div className="hurricane-effect">
            {winds} {rains} {lightning}
        </div>
    );
};

export default HurricaneEffect;
