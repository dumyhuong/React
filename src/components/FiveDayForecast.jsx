import React from "react";
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import CloudIcon from '@mui/icons-material/Cloud';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

/**
 * Chọn icon theo điều kiện thời tiết
 * @param {string} condition - sun, cloud, rain, snow, thunderstorm
 */
const getWeatherIcon = (condition) => {
  switch (condition) {
    case 'sun':
      return <WbSunnyIcon style={{ color: 'orange', fontSize: 22 }} />;
    case 'rain':
      return <BeachAccessIcon style={{ color: '#1E90FF', fontSize: 22 }} />;
    case 'snow':
      return <AcUnitIcon style={{ color: '#A9D0F5', fontSize: 22 }} />;
    case 'thunderstorm':
      return <ThunderstormIcon style={{ color: 'darkgray', fontSize: 22 }} />;
    case 'cloud':
    default:
      return <CloudIcon style={{ color: 'gray', fontSize: 22 }} />;
  }
};

/**
 * FiveDayForecast: hiển thị dự báo 5 ngày
 * @param {object} forecastData - { list: [{ date, temp_max, temp_min, condition, sunrise, sunset }] }
 */
const FiveDayForecast = ({ forecastData }) => {
  if (!forecastData || !forecastData.list || forecastData.list.length === 0) return null;

  // Format ngày: 29 Oct, 30 Oct...
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short" }).format(date);
  };

  return (
    <div style={{
      backgroundColor: "#4B5563",
      color: "white",
      borderRadius: "0.5rem",
      padding: "15px",
      width: "250px",
      boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
      fontFamily: 'Arial, sans-serif',
      margin: "20px auto"
    }}>
      <h3 style={{ textAlign: "center", marginBottom: "10px" }}>5-Day Forecast</h3>
      {forecastData.list.map((item, index) => (
        <div key={index} style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px',
          padding: '5px 0',
          borderBottom: index < forecastData.list.length - 1 ? '1px solid rgba(255,255,255,0.2)' : 'none'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {getWeatherIcon(item.condition)}
            <span style={{ fontWeight: 'bold' }}>
              {Math.round(item.temp_max)}° / {Math.round(item.temp_min)}°
            </span>
          </div>
          <div style={{ fontSize: '14px' }}>{formatDate(item.date)}</div>
          <div style={{ textTransform: 'capitalize', fontSize: '13px', maxWidth: '90px', textAlign: 'right' }}>
            {item.condition}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FiveDayForecast;
