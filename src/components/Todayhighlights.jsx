// src/components/TodayHighlights.jsx
import React, { useState } from "react";
import { Sun, Moon, Thermometer, Wind, Droplets, Gauge } from "lucide-react";

const formatTime = (timestamp) => {
  if (!timestamp) return '-';
  return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const TodayHighlights = ({ weatherData }) => {
  if (!weatherData) return null;

  const allHighlights = [
    { id: 'max_min', title: "Max / Min Temp", value: `${Math.round(weatherData.temp_max)}° / ${Math.round(weatherData.temp_min)}°C`, Icon: Thermometer },
    { id: 'feels_like', title: "Feels Like", value: `${Math.round(weatherData.feels_like)}°C`, Icon: Gauge },
    { id: 'humidity', title: "Humidity", value: `${Math.round(weatherData.humidity)}%`, Icon: Droplets },
    { id: 'wind_speed', title: "Wind Speed", value: `${Math.round(weatherData.wind_speed * 10) / 10} km/h`, Icon: Wind },
  ];

  const [focusedMetric, setFocusedMetric] = useState(allHighlights[0]);

  return (
    <div className="bg-gray-700 text-white w-full max-w-4xl mx-auto rounded-xl p-6 md:p-8 mt-6 shadow-2xl">
      <div className="text-2xl font-semibold mb-6">Today's Highlights</div>

      <div className="bg-gray-800 p-6 rounded-xl text-center mb-6 transition duration-300 border border-blue-500">
        <p className="text-sm uppercase text-gray-400 font-medium">{focusedMetric.title}</p>
        <div className="flex justify-center items-center mt-2">
          <focusedMetric.Icon className="w-10 h-10 text-blue-400 mr-3" />
          <p className="text-4xl font-bold">{focusedMetric.value}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {allHighlights.map(h => (
          <div
            key={h.id}
            className={`p-3 rounded-xl shadow-lg transition duration-200 cursor-pointer 
                        ${focusedMetric.id === h.id ? 'bg-blue-600 border-blue-400 scale-[1.03] ring-2 ring-blue-300' : 'bg-gray-800 hover:bg-gray-600 border border-gray-700'}`}
            onClick={() => setFocusedMetric(h)}
          >
            <div className="flex items-center space-x-2 mb-2">
              <h.Icon className={`w-5 h-5 ${focusedMetric.id === h.id ? 'text-white' : 'text-gray-400'}`} />
              <span className={`text-xs font-medium uppercase ${focusedMetric.id === h.id ? 'text-white' : 'text-gray-400'}`}>{h.title}</span>
            </div>
            <div className="text-xl font-bold text-white">
              <span className={`${focusedMetric.id === h.id ? 'text-white' : 'text-gray-300'}`}>{h.value}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 p-6 rounded-xl flex flex-col sm:flex-row justify-around items-center gap-6 mt-6 shadow-md">
        <div className="text-center transition duration-200 hover:scale-[1.03] cursor-default">
          <Sun className="w-10 h-10 mx-auto text-yellow-400" />
          <p className="text-sm mt-2 text-gray-400">Sunrise</p>
          <p className="text-2xl mt-1 font-bold">{formatTime(weatherData.sunrise)}</p>
        </div>
        <div className="sm:h-20 sm:w-px w-20 h-px bg-gray-600"></div>
        <div className="text-center transition duration-200 hover:scale-[1.03] cursor-default">
          <Moon className="w-10 h-10 mx-auto text-gray-400" />
          <p className="text-sm mt-2 text-gray-400">Sunset</p>
          <p className="text-2xl mt-1 font-bold">{formatTime(weatherData.sunset)}</p>
        </div>
      </div>
    </div>
  );
};

export default TodayHighlights;
