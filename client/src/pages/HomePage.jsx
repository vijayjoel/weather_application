// HomePage.jsx - main page: search + current weather + forecast
import React, { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import CurrentWeatherCard from "../components/CurrentWeatherCard";
import ForecastList from "../components/ForecastList";
import { getCurrentWeather, getForecast } from "../api/weather";

export default function HomePage() {
  const [location, setLocation] = useState(null);
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLocationSelect = (loc) => {
    setLocation(loc);
  };

  useEffect(() => {
    if (!location) return;

    const loadWeather = async () => {
      setLoading(true);
      setError("");

      try {
        const [current, forecastData] = await Promise.all([
          getCurrentWeather(location),
          getForecast(location),
        ]);
        setCurrentWeather(current);
        setForecast(forecastData);
      } catch (err) {
        console.error(err);
        setError("Failed to load weather data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadWeather();
  }, [location]);

  return (
    <div className="app-container">
      <div className="sun"></div>
      <div className="cloud cloud1"></div>
      <div className="cloud cloud2"></div>
      <div className="cloud cloud3"></div>
      <header className="header">
        <div className="logo">
          Weather Forecasting App by Vijay Joel
          <a href="https://github.com/vijayjoel" target="_blank" rel="noopener noreferrer" className="github-link">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="github-logo">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
        </div>
        <SearchBar onLocationSelect={handleLocationSelect} />
      </header>

      <main className="main-grid">
        <section>
          {error && <p className="muted">{error}</p>}
          {!location && !error && (
            <p className="muted">
              Search for a city or use your location to see the forecast.
            </p>
          )}
          {loading && <p className="muted">Loading weather...</p>}
          {currentWeather && !loading && (
            <CurrentWeatherCard data={currentWeather} />
          )}
        </section>

        <section>
          {forecast && !loading && (
            <ForecastList data={forecast} />
          )}
        </section>
      </main>
    </div>
  );
}
