import React from "react";
import { getWeatherIcon } from "../utils/weatherUtils";

const DaySelector = ({ day, isSelected, onClick }) => {
  const Icon = getWeatherIcon(day.condition);
  const dayName = new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' });

  return (
    <div
      onClick={onClick}
      className={`p-3 md:p-4 rounded-lg flex flex-col items-center cursor-pointer transition duration-300 hover:bg-blue-700 ${isSelected ? 'bg-blue-600 scale-105 shadow-lg' : 'bg-gray-800'}`}
    >
      <div className="text-sm font-semibold">{dayName}</div>
      <Icon className="w-8 h-8 my-2 text-white" />
      <div className="text-xs">{Math.round(day.temp_max)}° / {Math.round(day.temp_min)}°</div>
    </div>
  );
};

const FiveDayForecast = ({ forecastData, selectedDayIndex, onSelectDay }) => {
  if (!forecastData || !forecastData.list) return null;

  return (
    <div className="bg-gray-700 text-white w-full max-w-4xl mx-auto rounded-xl p-6 md:p-8 mt-6 shadow-xl">
      <div className="text-2xl font-semibold mb-4">5-Day Forecast</div>
      <div className="flex justify-between gap-2 md:gap-4 overflow-x-auto pb-2">
        {forecastData.list.map((day, index) => {
          const isSelected = index === selectedDayIndex;
          const dayName = new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' });

          return (
            <div
              key={day.date}
              onClick={() => onSelectDay(index)}
              className={`p-3 md:p-4 rounded-lg flex flex-col items-center cursor-pointer transition duration-300 hover:bg-blue-700 ${isSelected ? 'bg-blue-600 scale-105 shadow-lg' : 'bg-gray-800'
                }`}
            >
              <div className="text-sm font-semibold">{dayName}</div>
              <div className="text-xs">{Math.round(day.temp_max)}° / {Math.round(day.temp_min)}°</div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 bg-gray-800 p-4 rounded-lg text-center text-gray-300">
        Details for <strong>{forecastData.list[selectedDayIndex].date}</strong>
        (Max: {Math.round(forecastData.list[selectedDayIndex].temp_max)}°C,
        Min: {Math.round(forecastData.list[selectedDayIndex].temp_min)}°C)
      </div>
    </div>
  );
};


export default FiveDayForecast;
