import React, { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import WeatherDashboard from "./components/WeatherDashboard";
import TodayHighlights from "./components/TodayHighlights";
import FiveDayForecast from "./components/FiveDayForecast";
import HourlyWeatherChart from "./components/HourlyWeatherChart";
import HomePage from "./components/pages/Homepage.jsx";

// Hiệu ứng thời tiết
import RainEffect from "./components/UI/RainEffect.jsx";
import SnowEffect from "./components/UI/SnowEffect.jsx";
import WindEffect from "./components/UI/WindEffect.jsx";
import ThunderstormEffect from "./components/UI/ThunderstormEffect.jsx";
import HurricaneEffect from "./components/UI/HurricaneEffect.jsx";

// Map Open-Meteo weather codes to conditions
const mapWeatherCode = (code) => {
  if (code === 0) return "sun";
  if (code >= 1 && code <= 3) return "cloudy";
  if (code >= 45 && code <= 48) return "cloudy";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return "snow";
  if (code >= 95 && code <= 99) return "thunderstorm";
  return "cloudy";
};

// Gradient màu nền theo nhiệt độ
const getBgGradient = (temp) => {
  if (temp <= 10) return "from-blue-900 via-blue-700 to-blue-500";
  if (temp <= 20) return "from-blue-700 via-blue-500 to-green-400";
  if (temp <= 30) return "from-yellow-400 via-orange-400 to-red-400";
  return "from-red-600 via-red-500 to-red-400";
};

const App = () => {
  const [currentPage, setCurrentPage] = useState("weather");
  const [coords, setCoords] = useState(null);
  const [cityCoords, setCityCoords] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [fiveDayForecast, setFiveDayForecast] = useState([]);
  const [hourlyData, setHourlyData] = useState([]);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // Fetch weather data
  const fetchWeather = useCallback(
    async (lat, lon, cityName = null) => {
      try {
        setLoading(true);
        setErrorMsg("");
        let locationName = cityName || cityCoords?.name;

        if (!locationName && lat && lon) {
          const resGeo = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`
          );
          const geoData = await resGeo.json();
          locationName =
            geoData.address?.city ||
            geoData.address?.town ||
            geoData.address?.village ||
            geoData.address?.state ||
            "Current Location";
        } else if (!locationName) {
          locationName = "Location Unknown";
        }

        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,weathercode&daily=temperature_2m_max,temperature_2m_min,weathercode,sunrise,sunset&timezone=auto`
        );
        const data = await res.json();

        if (!data.current_weather) {
          setErrorMsg("No weather data found");
          return;
        }

        // Chuẩn bị dữ liệu 5 ngày
        const fiveDays = data.daily.time.slice(0, 5).map((d, i) => ({
          date: d,
          temp_max: data.daily.temperature_2m_max[i],
          temp_min: data.daily.temperature_2m_min[i],
          condition: mapWeatherCode(data.daily.weathercode[i]),
          sunrise: data.daily.sunrise[i],
          sunset: data.daily.sunset[i],
        }));
        setFiveDayForecast(fiveDays);

        // Dữ liệu hiện tại
        const todayForecast = fiveDays[0];
        setWeatherData({
          name: locationName,
          temp: data.current_weather.temperature,
          condition: mapWeatherCode(data.current_weather.weathercode),
          sunrise: todayForecast.sunrise,
          sunset: todayForecast.sunset,
          feels_like: data.current_weather.temperature,
          humidity: 50,
          wind_speed: 10,
          temp_max: todayForecast.temp_max,
          temp_min: todayForecast.temp_min,
        });

        // Dữ liệu hourly
        const hourly = data.hourly.time.map((t, i) => ({
          date: t.split("T")[0],
          time: new Date(t).getHours() + ":00",
          temp: data.hourly.temperature_2m[i],
          condition: mapWeatherCode(data.hourly.weathercode[i]),
        }));
        setHourlyData(hourly);
      } catch (err) {
        console.error(err);
        setErrorMsg("Cannot fetch weather data");
        setWeatherData(null);
        setHourlyData([]);
        setFiveDayForecast([]);
      } finally {
        setLoading(false);
      }
    },
    [cityCoords?.name]
  );

  // Lấy vị trí hiện tại
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
        () => setCoords({ lat: 10.7769, lon: 106.7009 }) // fallback HCMC
      );
    } else {
      setCoords({ lat: 10.7769, lon: 106.7009 });
    }
  }, []);

  useEffect(() => {
    if (coords) fetchWeather(coords.lat, coords.lon);
  }, [coords, fetchWeather]);

  // Search city
  const handleSearch = async (cityName) => {
    try {
      setLoading(true);
      setErrorMsg("");
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${cityName}&limit=1`
      );
      const geoData = await geoRes.json();
      if (!geoData || geoData.length === 0) {
        setErrorMsg("City not found.");
        return;
      }
      const { lat, lon, display_name } = geoData[0];
      setCityCoords({ lat: parseFloat(lat), lon: parseFloat(lon), name: display_name.split(",")[0] });
      setCoords({ lat: parseFloat(lat), lon: parseFloat(lon) });
    } catch (err) {
      console.error(err);
      setErrorMsg("Error fetching city coordinates");
    } finally {
      setLoading(false);
    }
  };

  // Current location manually
  const handleLocation = () => {
    if (navigator.geolocation) {
      setCityCoords(null);
      navigator.geolocation.getCurrentPosition(
        (pos) => setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
        () => setCoords({ lat: 10.7769, lon: 106.7009 })
      );
    } else {
      setCoords({ lat: 10.7769, lon: 106.7009 });
      setCityCoords({ lat: 10.7769, lon: 106.7009, name: "Ho Chi Minh City" });
    }
  };

  // Lấy hourly cho ngày được chọn
  const currentHourlyData = hourlyData.filter(
    (h) => h.date === fiveDayForecast[selectedDayIndex]?.date
  );

  const bgGradient = weatherData
    ? getBgGradient(fiveDayForecast[selectedDayIndex]?.temp_max || weatherData.temp)
    : "from-gray-700 via-gray-600 to-gray-500";

  return (
    <div className={`min-h-screen font-sans bg-gradient-to-br ${bgGradient} relative`}>
      <Navbar
        onSearch={handleSearch}
        onLocation={handleLocation}
        isWeatherPage={currentPage === "weather"}
        onNavigate={setCurrentPage}
      />

      <main className="p-4 md:p-6 lg:p-8 relative z-10">
        {currentPage === "home" && <HomePage />}

        {currentPage === "weather" && (
          <>
            {loading && <div className="text-center text-white text-xl mt-20">Đang tải dữ liệu thời tiết...</div>}
            {!loading && errorMsg && (
              <div className="text-center text-red-400 text-xl mt-20 p-4 bg-gray-800 max-w-md mx-auto rounded-lg shadow-lg">
                {errorMsg}
              </div>
            )}
            {!loading && weatherData && (
              <div className="flex flex-col space-y-6 relative">
                <WeatherDashboard weatherData={weatherData} />
                <TodayHighlights weatherData={weatherData} />
                <FiveDayForecast
                  forecastData={{ list: fiveDayForecast }}
                  selectedDayIndex={selectedDayIndex}
                  onSelectDay={setSelectedDayIndex}
                />
                <HourlyWeatherChart hourlyData={currentHourlyData} />

                {/* Hiệu ứng thời tiết */}
                {fiveDayForecast[selectedDayIndex]?.condition === "rain" && <RainEffect />}
                {fiveDayForecast[selectedDayIndex]?.condition === "snow" && <SnowEffect />}
                {fiveDayForecast[selectedDayIndex]?.condition === "wind" && <WindEffect />}
                {fiveDayForecast[selectedDayIndex]?.condition === "thunderstorm" && <ThunderstormEffect />}
                {fiveDayForecast[selectedDayIndex]?.condition === "hurricane" && <HurricaneEffect />}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default App;
