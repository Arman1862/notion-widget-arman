// src/components/WeatherDisplay.jsx (butuh API KEY)
import React, { useState, useEffect } from 'react';

const WeatherDisplay = ({ city = 'Jakarta' }) => {
  const [weather, setWeather] = useState(null);
  const apiKey = 'c914610caa0dea91b9c8492ecfc1720d'; // Ganti ini!

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const response = await fetch(url);
        const data = await response.json();
        setWeather(data);
      } catch (error) {
        console.error("Error fetching weather:", error);
      }
    };

    fetchWeather();
    // Fetch setiap 1 jam
    const interval = setInterval(fetchWeather, 3600000); 
    return () => clearInterval(interval);
  }, [city, apiKey]);

  if (!weather) return <div>Loading weather...</div>;

  const temp = Math.round(weather.main.temp);
  const description = weather.weather[0].description;
  const iconCode = weather.weather[0].icon;
  const iconUrl = `http://openweathermap.org/img/wn/${iconCode}.png`;

  return (
    <div style={{ display: 'flex', alignItems: 'center', margin: '10px 0' }}>
      <img src={iconUrl} alt={description} style={{ width: '40px' }} />
      <span style={{ fontSize: '1.2em', marginLeft: '5px' }}>
        {temp}°C | {description}
      </span>
    </div>
  );
};

export default WeatherDisplay;