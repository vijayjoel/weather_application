// Weather controller
// Handles request logic for weather endpoints and calls the weather service

import { getCurrentWeather as getWeatherFromService, getForecast as getForecastFromService } from '../services/weatherService.js';

export const getCurrentWeather = async (req, res) => {
  try {
    const { lat, lon, city } = req.query;
    
    if (!lat || !lon) {
      return res.status(400).json({ error: 'lat and lon are required' });
    }
    
    const weatherData = await getWeatherFromService(parseFloat(lat), parseFloat(lon), city);
    res.json(weatherData);
  } catch (error) {
    console.error('Error in getCurrentWeather:', error);
    res.status(500).json({ error: error.message });
  }
};

export const getForecast = async (req, res) => {
  try {
    const { lat, lon } = req.query;
    
    if (!lat || !lon) {
      return res.status(400).json({ error: 'lat and lon are required' });
    }
    
    const forecastData = await getForecastFromService(parseFloat(lat), parseFloat(lon));
    res.json(forecastData);
  } catch (error) {
    console.error('Error in getForecast:', error);
    res.status(500).json({ error: error.message });
  }
};
