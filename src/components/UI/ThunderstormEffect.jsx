import React from "react";
import "./WeatherEffects.css";

const ThunderstormEffect = () => {
    const flashes = Array.from({ length: 20 }, (_, i) => <div key={i} className="lightning" style={{ "--i": i }} />);
    return <div className="thunderstorm-effect">{flashes}</div>;
};

export default ThunderstormEffect;
