import React from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import CloudIcon from '@mui/icons-material/Cloud';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

/** Lấy icon theo condition */
const getWeatherIcon = (condition) => {
    switch (condition) {
        case 'sun':
            return <WbSunnyIcon style={{ color: 'orange', fontSize: 20 }} />;
        case 'rain':
            return <BeachAccessIcon style={{ color: '#1E90FF', fontSize: 20 }} />;
        case 'snow':
            return <AcUnitIcon style={{ color: '#A9D0F5', fontSize: 20 }} />;
        case 'thunderstorm':
            return <ThunderstormIcon style={{ color: 'darkgray', fontSize: 20 }} />;
        case 'cloud':
        default:
            return <CloudIcon style={{ color: 'gray', fontSize: 20 }} />;
    }
};

/** Tick trục X hiển thị icon */
const CustomizedXAxisTick = ({ x, y, payload, hourlyData }) => {
    const item = hourlyData.find(d => d.time === payload.value);
    if (!item) return null;
    return (
        <g transform={`translate(${x},${y})`}>
            <foreignObject x={-10} y={-30} width={24} height={24}>
                {getWeatherIcon(item.condition)}
            </foreignObject>
            <text x={0} y={15} textAnchor="middle" fill="#666" fontSize={12}>
                {payload.value}
            </text>
        </g>
    );
};

/** Tooltip hiển thị temp + condition */
const CustomTooltip = ({ active, payload, label, hourlyData }) => {
    if (active && payload && payload.length) {
        const dataPoint = hourlyData.find(d => d.time === label);
        const conditionDesc = dataPoint ? dataPoint.condition : 'N/A';
        return (
            <div style={{
                backgroundColor: 'rgba(0,0,0,0.8)',
                padding: '8px 12px',
                color: 'white',
                borderRadius: '6px',
                fontSize: '14px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
            }}>
                <p style={{ margin: 0, fontWeight: 'bold' }}>{label}</p>
                <p style={{ margin: 0 }}>{payload[0].value}°C</p>
                <p style={{ marginTop: '4px', textTransform: 'capitalize' }}>{conditionDesc}</p>
            </div>
        );
    }
    return null;
};

/** Component HourlyWeatherChart */
const HourlyWeatherChart = ({ hourlyData = [] }) => {
    if (!hourlyData || hourlyData.length === 0) {
        return (
            <div style={{
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                padding: '20px',
                marginTop: '20px',
                textAlign: 'center',
                color: 'gray',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <ErrorOutlineIcon style={{ color: 'gray', marginRight: '5px' }} />
                Không có dữ liệu dự báo theo giờ.
            </div>
        );
    }

    const temps = hourlyData.map(d => d.temp);
    const minTemp = Math.min(...temps);
    const maxTemp = Math.max(...temps);

    return (
        <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            padding: '20px',
            marginTop: '20px',
            overflowX: 'auto',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
            <h3 style={{ marginBottom: '15px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                Dự báo 12 Giờ tới
            </h3>
            <div style={{ width: `${hourlyData.length * 70}px`, minWidth: '100%', height: '250px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={hourlyData} margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                        <XAxis
                            dataKey="time"
                            height={60}
                            tickLine={false}
                            axisLine={false}
                            tick={<CustomizedXAxisTick hourlyData={hourlyData} />}
                            interval={0}
                        />
                        <YAxis hide domain={[Math.floor(minTemp - 2), Math.ceil(maxTemp + 2)]} />
                        <Tooltip content={<CustomTooltip hourlyData={hourlyData} />} />
                        <Line
                            type="monotone"
                            dataKey="temp"
                            stroke="#2563EB"
                            strokeWidth={3}
                            dot={{ stroke: '#2563EB', strokeWidth: 2, r: 4 }}
                            activeDot={{ r: 8 }}
                            animationDuration={1500}
                            animationEasing="ease-out"
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
            <div style={{
                marginTop: '15px',
                display: 'flex',
                justifyContent: 'space-between',
                width: `${hourlyData.length * 70}px`,
                padding: '0 20px'
            }}>
                {hourlyData.map((d, index) => (
                    <p key={index} style={{ fontWeight: 'bold', fontSize: '14px', width: '40px', textAlign: 'center' }}>
                        {Math.round(d.temp)}°
                    </p>
                ))}
            </div>
        </div>
    );
};

export default HourlyWeatherChart;
