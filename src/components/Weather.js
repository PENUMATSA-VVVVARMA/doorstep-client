import React, { useState } from 'react';
import axios from 'axios';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');

  const apiKey = "897d3044712a17e6e1b9f04a7beaed10";

  const fetchWeather = () => {
    if (city.trim() === '') {
      setError('Please enter a city name.');
      return;
    }

    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    axios.get(url)
      .then(response => {
        setWeatherData(response.data);
        setError('');
      })
      .catch(err => {
        setWeatherData(null);
        setError('City not found or API error.');
      });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h2>Search Weather by City</h2>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={e => setCity(e.target.value)}
          style={{ flex: 1, padding: '8px' }}
        />
        <button onClick={fetchWeather} style={{ padding: '8px 12px' }}>
          Search
        </button>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {weatherData && (
        <div>
          <h3>{weatherData.city.name}, {weatherData.city.country}</h3>
          <ul>
            {weatherData.list.slice(0, 5).map((item, index) => (
              <li key={index}>
                <strong>{item.dt_txt}</strong> — {item.main.temp}°C, {item.weather[0].description}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Weather;
