// src/components/WeatherDashboard.jsx
import React from "react";
import { Sun, Cloud, CloudRain, CloudSnow, Zap } from "lucide-react";
import { getWeatherIcon } from "../utils/weatherUtils";

const WeatherDashboard = ({ weatherData }) => {
  const Icon = getWeatherIcon(weatherData.condition);
  return (
    <div className="flex flex-col md:flex-row items-center justify-between p-8 bg-gradient-to-r from-blue-600 to-blue-400 text-white max-w-4xl mx-auto rounded-xl shadow-xl mt-6">
      <div className="text-center md:text-left mb-6 md:mb-0">
        <h1 className="text-4xl font-light">{weatherData.name}</h1>
        <p className="text-8xl font-bold mt-2">{Math.round(weatherData.temp)}°C</p>
        <p className="text-xl font-medium mt-2 capitalize">{weatherData.condition.replace('-', ' ')}</p>
      </div>
      <div className="flex items-center justify-center">
        <Icon className="w-32 h-32 text-white animate-pulse" />
      </div>
    </div>
  );
};

export default WeatherDashboard;
