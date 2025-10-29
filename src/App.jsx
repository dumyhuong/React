import React, { useState, useEffect } from "react";

import Navbar from './components/Navbar.jsx';
import WeatherDashboard from './components/WeatherDashboard.jsx';
import HourlyWeatherChart from './components/HourlyWeatherChart.jsx';
import FiveDayForecast from './components/FiveDayForecast.jsx';
import TodayHighlights from './components/TodayHighlights.jsx';

// Map Open-Meteo weathercode sang tên condition
const mapWeatherCode = (code) => {
  if (code === 0) return "sun";
  if (code >= 1 && code <= 3) return "cloud";
  if (code >= 45 && code <= 48) return "cloud";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  if (code >= 71 && code <= 77 || code >= 85 && code <= 86) return "snow";
  if (code >= 95 && code <= 99) return "thunderstorm";
  return "cloud";
};

const App = () => {
  const [coords, setCoords] = useState(null);
  const [cityCoords, setCityCoords] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [hourlyData, setHourlyData] = useState([]);
  const [fiveDayForecast, setFiveDayForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // Fetch dữ liệu Open-Meteo
  const fetchWeather = async (lat, lon, cityName = null) => {
    try {
      setLoading(true);
      setErrorMsg("");

      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,weathercode&daily=temperature_2m_max,temperature_2m_min,weathercode,sunrise,sunset&timezone=auto`
      );
      const data = await res.json();

      if (!data.current_weather) {
        setErrorMsg("Không tìm thấy dữ liệu thời tiết!");
        setWeatherData(null);
        return;
      }

      // WeatherDashboard
      setWeatherData({
        name: cityName || cityCoords?.name || "Current Location",
        temp: data.current_weather.temperature,
        condition: mapWeatherCode(data.current_weather.weathercode),
        sunrise: data.daily.sunrise[0],
        sunset: data.daily.sunset[0],
      });

      // HourlyWeatherChart
      const hours = data.hourly.time.slice(0, 12).map((t, i) => ({
        time: new Date(t).getHours() + ":00",
        temp: data.hourly.temperature_2m[i],
        condition: mapWeatherCode(data.hourly.weathercode[i]),
      }));
      setHourlyData(hours);

      // FiveDayForecast
      const fiveDays = data.daily.time.slice(0, 5).map((d, i) => ({
        date: d,
        temp_max: data.daily.temperature_2m_max[i],
        temp_min: data.daily.temperature_2m_min[i],
        condition: mapWeatherCode(data.daily.weathercode[i]),
        sunrise: data.daily.sunrise[i],
        sunset: data.daily.sunset[i],
      }));
      setFiveDayForecast(fiveDays);

    } catch (err) {
      console.error(err);
      setErrorMsg("Cannot fetch weather data.");
      setWeatherData(null);
      setHourlyData([]);
      setFiveDayForecast([]);
    } finally {
      setLoading(false);
    }
  };

  // Lấy geolocation
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
        () => setCoords({ lat: 10.7769, lon: 106.7009 }) // fallback HCM
      );
    } else {
      setCoords({ lat: 10.7769, lon: 106.7009 });
    }
  }, []);

  useEffect(() => {
    if (coords) fetchWeather(coords.lat, coords.lon);
  }, [coords]);

  // Search city
  const handleSearch = async (cityName) => {
    try {
      setLoading(true);
      setErrorMsg("");

      const geoRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${cityName}`);
      const geoData = await geoRes.json();
      if (!geoData || geoData.length === 0) {
        setErrorMsg("City not found.");
        return;
      }
      const { lat, lon, display_name } = geoData[0];
      setCityCoords({ lat: parseFloat(lat), lon: parseFloat(lon), name: display_name });
      setCoords({ lat: parseFloat(lat), lon: parseFloat(lon) });
    } catch (err) {
      console.error(err);
      setErrorMsg("Error fetching city coordinates.");
    } finally {
      setLoading(false);
    }
  };

  const handleLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
        () => alert("Cannot access location, fallback to HCM")
      );
    } else alert("Browser does not support geolocation");
  };

  return (
    <div style={{ padding: "10px" }}>
      <Navbar onSearch={handleSearch} onLocation={handleLocation} />

      {loading && <div style={{ textAlign: "center", marginTop: "50px" }}>Loading...</div>}
      {!loading && errorMsg && <div style={{ textAlign: "center", marginTop: "50px", color: "red" }}>{errorMsg}</div>}

      {!loading && weatherData && (
        <div>
          <WeatherDashboard weatherData={weatherData} />
          <HourlyWeatherChart hourlyData={hourlyData} />
          <FiveDayForecast forecastData={{ list: fiveDayForecast }} />
          <TodayHighlights weatherData={weatherData} />
        </div>
      )}
    </div>
  );
};

export default App;
