// src/components/HourlyWeatherChart.jsx
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const HourlyWeatherChart = ({ hourlyData }) => {
    if (!hourlyData || hourlyData.length === 0) return null;

    return (
        <div className="bg-gray-700 text-white w-full max-w-4xl mx-auto rounded-xl p-6 md:p-8 mt-6 shadow-xl">
            <div className="text-2xl font-semibold mb-4">Hourly Temperature (Next 12h)</div>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={hourlyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" />
                        <XAxis dataKey="time" stroke="#D1D5DB" />
                        <YAxis unit="°C" stroke="#D1D5DB" domain={['auto', 'auto']} tickFormatter={v => Math.round(v)} />
                        <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }} formatter={(value, name, props) => [`${Math.round(value)}°C`, props.payload.time]} />
                        <Line type="monotone" dataKey="temp" stroke="#FBBF24" strokeWidth={2} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default HourlyWeatherChart;
