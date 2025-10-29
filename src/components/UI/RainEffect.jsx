import React from "react";
import "./WeatherEffects.css";

const RainEffect = () => {
    const drops = Array.from({ length: 100 }, (_, i) => <div key={i} className="raindrop" style={{ "--i": i }} />);
    return <div className="rain-effect">{drops}</div>;
};

export default RainEffect;
