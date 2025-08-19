import React, { useEffect, useState } from "react";
import WeatherBackground from "./components/WeatherBackground";
import Forecast from "./components/Forecast";
import { formatForecastData } from "./components/Helper";

const API_KEY = "10a64a941ee3eb989a07e149c355e282"; // 🔑 apni OpenWeather API key daal

const App = () => {
  const [city, setCity] = useState("Mumbai");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  // fetch current weather
  const fetchWeather = async (city) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      if (data.cod === 200) {
        setWeather(data);
      } else {
        setWeather(null);
        alert("⚠️ City not found!");
      }
    } catch (err) {
      console.error("Error fetching weather:", err);
    }
  };

  // fetch forecast
  const fetchForecast = async (city) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      if (data.cod === "200") {
        const formatted = formatForecastData(data.list);
        setForecast(formatted);
      } else {
        setForecast([]);
      }
    } catch (err) {
      console.error("Error fetching forecast:", err);
    }
  };

  // initial load
  useEffect(() => {
    fetchWeather(city);
    fetchForecast(city);
  }, []);

  // handle search submit
  const handleSearch = (e) => {
    e.preventDefault(); // 🔥 reload stop karega
    if (!city.trim()) return;
    fetchWeather(city);
    fetchForecast(city);
  };

  return (
    <div className="relative min-h-screen text-white flex flex-col items-center justify-center p-6">
      {weather && (
        <WeatherBackground
          condition={weather.weather[0].main}
          isDay={
            weather.dt > weather.sys.sunrise &&
            weather.dt < weather.sys.sunset
          }
        />
      )}

      <div className="relative z-10 text-center max-w-2xl w-full">
        <h1 className="text-4xl font-bold mb-6">🌍 Weather App</h1>

        {/* search bar */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-6 justify-center">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city..."
            className="px-4 py-2 rounded-xl text-black w-2/3"
          />
          <button
            type="submit"
            className="bg-blue-600 px-4 py-2 rounded-xl hover:bg-blue-700 transition"
          >
            Search
          </button>
        </form>

        {/* current weather */}
        {weather && (
          <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 shadow-lg mb-6">
            <h2 className="text-3xl font-bold">{weather.name}</h2>
            <p className="text-lg">{weather.weather[0].main}</p>
            <p className="text-2xl mt-2">
              🌡 {Math.round(weather.main.temp)}°C
            </p>
            <p>
              Min: {Math.round(weather.main.temp_min)}°C | Max:{" "}
              {Math.round(weather.main.temp_max)}°C
            </p>
            <p>💧 Humidity: {weather.main.humidity}%</p>
            <p>🌬 Wind: {weather.wind.speed} m/s</p>
          </div>
        )}

        {/* forecast */}
        {forecast.length > 0 && <Forecast forecast={forecast} />}
      </div>
    </div>
  );
};

export default App;
