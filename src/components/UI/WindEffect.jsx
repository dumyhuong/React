import React from "react";
import "./WeatherEffects.css";

const WindEffect = () => {
    const lines = Array.from({ length: 50 }, (_, i) => <div key={i} className="wind-line" style={{ "--i": i }} />);
    return <div className="wind-effect">{lines}</div>;
};

export default WindEffect;
