import React, { useEffect, useState } from "react";

export default function Result({ weatherData, historyData, historySearch }) {
  const [time, setTime] = useState(new Date());

  // live clock
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const historyItems = historyData.map((item, index) => (
    <li
      onClick={() => historySearch(item)}
      className="text-xl cursor-pointer hover:underline"
      key={index}
    >
      {item}
    </li>
  ));

  return (
   <div className="relative z-10 grid grid-cols-4 shadow-2xl mt-5 p-2 rounded-2xl backdrop-blur-md bg-white/10 border border-white/20 text-white">

      {/* History Sidebar */}
      <div className="col-span-1 border-r-2 border-gray-600 p-3">
        <span className="text-center block font-bold text-lg">History</span>
        <ul className="mt-2 space-y-2">{historyItems}</ul>
      </div>

      {/* Weather Content */}
      <div className="col-span-3 flex flex-col justify-center items-center relative p-6 bg-gradient-to-r from-orange-500 to-gray-800 rounded-2xl">
        {weatherData && weatherData.main ? (
          <>
            {/* Location */}
            <h2 className="text-3xl font-bold mb-2">
              {weatherData.name}, {weatherData.sys.country}
            </h2>

            {/* Time & Date */}
            <p className="text-lg mb-2">
              {time.toLocaleTimeString()} |{" "}
              {time.toLocaleDateString("en-GB", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>

            {/* Temperature */}
            <h1 className="text-7xl font-extrabold mb-2">
              {Math.round(weatherData.main.temp)}°C
            </h1>

            {/* Condition */}
            <div className="flex items-center space-x-2 mb-4">
              <img
                src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                alt={weatherData.weather[0].main}
              />
              <span className="text-3xl">{weatherData.weather[0].main}</span>
            </div>

            {/* Extra Info */}
            <div className="grid grid-cols-3 gap-6 text-lg font-semibold">
              <div>
                <p>💧 Humidity</p>
                <p>{weatherData.main.humidity}%</p>
              </div>
              <div>
                <p>👁 Visibility</p>
                <p>{(weatherData.visibility / 1000).toFixed(1)} km</p>
              </div>
              <div>
                <p>🌬 Wind</p>
                <p>{weatherData.wind.speed} km/h</p>
              </div>
            </div>
          </>
        ) : (
          <h3 className="text-center p-3 text-3xl"> Enter Your city name above </h3>
        )}
      </div>
    </div>
  );
}
