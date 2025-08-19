import React from "react";
import windIcon from "../assets/wind.png";
import humidityIcon from "../assets/humidity.png";
import visibilityIcon from "../assets/visibility.png";
import sunriseIcon from "../assets/sunrise.png";
import sunsetIcon from "../assets/sunset.png";

const Icon = ({ src, alt, label }) => {
  return (
    <div
      className="flex flex-col items-center justify-center p-6 w-40 h-40 
                 bg-white/20 backdrop-blur-md border border-white/30 
                 rounded-2xl shadow-lg transition-all duration-300 
                 hover:scale-110 hover:shadow-2xl hover:bg-white/30 cursor-pointer"
    >
      <img src={src} alt={alt} className="w-12 h-12 mb-3" />
      <p className="text-white text-sm font-semibold">{label}</p>
    </div>
  );
};

const WeatherIcons = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-10 bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900 text-white">
      <h1 className="text-3xl font-bold tracking-wide">Weather Insights</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        <Icon src={windIcon} alt="Wind" label="Wind" />
        <Icon src={humidityIcon} alt="Humidity" label="Humidity" />
        <Icon src={visibilityIcon} alt="Visibility" label="Visibility" />
        <Icon src={sunriseIcon} alt="Sunrise" label="Sunrise" />
        <Icon src={sunsetIcon} alt="Sunset" label="Sunset" />
      </div>
    </div>
  );
};

export default WeatherIcons;
