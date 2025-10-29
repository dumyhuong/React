// src/utils/weatherUtils.jsx
import React from "react";
import { Sun, Cloud, CloudRain, CloudSnow, Zap } from "lucide-react";

/**
 * Map Open-Meteo weathercode to condition string
 * @param {number} code - weathercode from API
 * @returns {string} condition: "sun", "cloudy", "rain", "snow", "thunderstorm"
 */
export const mapWeatherCode = (code) => {
    if (code === 0) return "sun";
    if (code >= 1 && code <= 3) return "cloudy";
    if (code >= 45 && code <= 48) return "cloudy";
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
    if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return "snow";
    if (code >= 95 && code <= 99) return "thunderstorm";
    return "cloudy";
};

/**
 * Get lucide-react icon component by condition string
 * @param {string} condition - "sun", "cloudy", "rain", "snow", "thunderstorm"
 * @returns {React Component} Icon
 */
export const getWeatherIcon = (condition) => {
    switch (condition) {
        case "sun": return Sun;
        case "cloudy": return Cloud;
        case "rain": return CloudRain;
        case "snow": return CloudSnow;
        case "thunderstorm": return Zap;
        default: return Cloud;
    }
};
