import React from "react";

/**
 * WeatherDashboard: hiển thị thời tiết hiện tại, hourly forecast và 5-day forecast
 * @param {object} data - Dữ liệu thời tiết hiện tại
 * @param {array} hourlyData - Dữ liệu dự báo theo giờ
 * @param {array} fiveDayForecast - Dữ liệu dự báo 5 ngày
 */
const WeatherDashboard = ({ data, hourlyData, fiveDayForecast }) => {
  if (!data) return null;

  return (
    <div style={{ fontFamily: "sans-serif", marginTop: "20px" }}>
      {/* Current weather */}
      <div
        style={{
          backgroundColor: "#374151",
          color: "white",
          padding: "1rem",
          borderRadius: "0.5rem",
          width: "100%",
          maxWidth: "500px",
          margin: "auto",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "24px", marginBottom: "0.5rem" }}>{data.name}</h2>
        <p style={{ fontSize: "48px", margin: "0" }}>{data.temp}°C</p>
        <p style={{ textTransform: "capitalize" }}>{data.condition}</p>
        <p style={{ fontSize: "14px", marginTop: "5px" }}>Sunrise: {data.sunrise}</p>
        <p style={{ fontSize: "14px", marginTop: "5px" }}>Sunset: {data.sunset}</p>
      </div>

      {/* Hourly forecast */}
      {hourlyData && hourlyData.length > 0 && (
        <div style={{ marginTop: "20px", maxWidth: "500px", margin: "20px auto" }}>
          <h3>Hourly Forecast</h3>
          <div style={{ display: "flex", overflowX: "auto", gap: "10px", padding: "5px" }}>
            {hourlyData.map((hour, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "#6B7280",
                  color: "white",
                  padding: "10px",
                  borderRadius: "0.5rem",
                  minWidth: "60px",
                  textAlign: "center",
                }}
              >
                <p style={{ margin: "0" }}>{hour.time}</p>
                <p style={{ margin: "0" }}>{hour.temp}°C</p>
                <p style={{ margin: "0", fontSize: "12px" }}>{hour.condition}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5-day forecast */}
      {fiveDayForecast && fiveDayForecast.length > 0 && (
        <div style={{ marginTop: "20px", maxWidth: "500px", margin: "20px auto" }}>
          <h3>5-Day Forecast</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {fiveDayForecast.map((day, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  backgroundColor: "#6B7280",
                  color: "white",
                  padding: "10px",
                  borderRadius: "0.5rem",
                }}
              >
                <span>{day.date}</span>
                <span>{day.temp_min}°C / {day.temp_max}°C</span>
                <span style={{ textTransform: "capitalize" }}>{day.condition}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherDashboard;
