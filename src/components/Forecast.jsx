import React from "react";

const Forecast = ({ forecast }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 mt-6">
      {forecast.map((day, idx) => (
        <div
          key={idx}
          className="bg-white/20 backdrop-blur-lg text-white rounded-2xl shadow-lg 
                     hover:scale-105 transition-transform duration-300 p-4 flex flex-col items-center"
        >
          <h3 className="font-semibold text-lg">
            {new Date(day.date).toLocaleDateString("en-US", {
              weekday: "short",
            })}
          </h3>
          <p className="text-2xl">{day.condition}</p>
          <p className="text-lg mt-2">
            🌡 {day.min}° / {day.max}°C
          </p>
        </div>
      ))}
    </div>
  );
};

export default Forecast;
