import React from "react";
import "./WeatherEffects.css";

const SnowEffect = () => {
    const flakes = Array.from({ length: 80 }, (_, i) => <div key={i} className="snowflake" style={{ "--i": i }} />);
    return <div className="snow-effect">{flakes}</div>;
};

export default SnowEffect;
