// Weather service
// Handles API calls to external weather services

const axios = require('axios');

const OPENWEATHER_API_KEY = process.env.WEATHER_API_KEY;
const OPENWEATHER_URL = 'https://api.openweathermap.org/data/2.5';
const OPEN_METEO_URL = 'https://api.open-meteo.com/v1';

const getCurrentWeather = async (lat, lon, city) => {
  try {
    // Try OpenWeatherMap first if API key is available
    if (OPENWEATHER_API_KEY && OPENWEATHER_API_KEY !== 'YOUR_OPENWEATHERMAP_KEY') {
      const url = `${OPENWEATHER_URL}/weather`;
      const response = await axios.get(url, {
        params: {
          lat: lat,
          lon: lon,
          appid: OPENWEATHER_API_KEY,
          units: 'metric' // Get temperature in Celsius
        }
      });
      
      return {
        name: response.data.name || city || 'Unknown Location',
        main: {
          temp: response.data.main.temp,
          humidity: response.data.main.humidity,
          feels_like: response.data.main.feels_like
        },
        weather: response.data.weather,
        wind: {
          speed: response.data.wind.speed
        }
      };
    } else {
      // Fallback to Open-Meteo if no API key
      const url = `${OPEN_METEO_URL}/forecast`;
      const response = await axios.get(url, {
        params: {
          latitude: lat,
          longitude: lon,
          current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
          timezone: 'auto'
        }
      });
      
      const { current } = response.data;
      
      return {
        name: city || 'Unknown Location',
        main: {
          temp: current.temperature_2m,
          humidity: current.relative_humidity_2m,
          feels_like: current.temperature_2m
        },
        weather: [
          {
            main: getWeatherDescription(current.weather_code),
            icon: getWeatherIcon(current.weather_code)
          }
        ],
        wind: {
          speed: current.wind_speed_10m
        }
      };
    }
  } catch (error) {
    throw new Error(`Failed to fetch current weather: ${error.message}`);
  }
};

const getForecast = async (lat, lon) => {
  try {
    // Try OpenWeatherMap first if API key is available
    if (OPENWEATHER_API_KEY && OPENWEATHER_API_KEY !== 'YOUR_OPENWEATHERMAP_KEY') {
      const url = `${OPENWEATHER_URL}/forecast`;
      const response = await axios.get(url, {
        params: {
          lat: lat,
          lon: lon,
          appid: OPENWEATHER_API_KEY,
          units: 'metric'
        }
      });
      
      // Transform OpenWeatherMap data to match expected format
      const dailyData = response.data.list.reduce((acc, item) => {
        const date = new Date(item.dt * 1000).toDateString();
        if (!acc[date]) {
          acc[date] = {
            temp_max: item.main.temp_max,
            temp_min: item.main.temp_min,
            weather_code: mapOWMtoWMO(item.weather[0].id),
            precipitation_sum: item.rain?.['3h'] || item.snow?.['3h'] || 0,
            time: new Date(item.dt * 1000)
          };
        } else {
          acc[date].temp_max = Math.max(acc[date].temp_max, item.main.temp_max);
          acc[date].temp_min = Math.min(acc[date].temp_min, item.main.temp_min);
        }
        return acc;
      }, {});
      
      return {
        daily: {
          time: Object.values(dailyData).map(d => d.time.toISOString().split('T')[0]),
          temperature_2m_max: Object.values(dailyData).map(d => d.temp_max),
          temperature_2m_min: Object.values(dailyData).map(d => d.temp_min),
          weather_code: Object.values(dailyData).map(d => d.weather_code),
          precipitation_sum: Object.values(dailyData).map(d => d.precipitation_sum)
        }
      };
    } else {
      // Fallback to Open-Meteo
      const url = `${OPEN_METEO_URL}/forecast`;
      const response = await axios.get(url, {
        params: {
          latitude: lat,
          longitude: lon,
          daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code',
          timezone: 'auto'
        }
      });
      return response.data;
    }
  } catch (error) {
    throw new Error(`Failed to fetch forecast: ${error.message}`);
  }
};

// Helper function to get weather description from WMO code
function getWeatherDescription(code) {
  const descriptions = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Foggy',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow',
    73: 'Moderate snow',
    75: 'Heavy snow',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail'
  };
  return descriptions[code] || 'Unknown';
}

// Helper function to map OpenWeatherMap weather codes to WMO codes
function mapOWMtoWMO(owmCode) {
  // Map OpenWeatherMap weather conditions to WMO weather codes
  if (owmCode === 800) return 0; // Clear sky
  if (owmCode === 801) return 1; // Mainly clear
  if (owmCode === 802) return 2; // Partly cloudy
  if (owmCode === 803 || owmCode === 804) return 3; // Overcast
  if (owmCode >= 300 && owmCode < 400) return 51; // Drizzle
  if (owmCode >= 500 && owmCode < 600) return 61; // Rain
  if (owmCode >= 600 && owmCode < 700) return 71; // Snow
  if (owmCode >= 700 && owmCode < 800) return 45; // Fog
  if (owmCode >= 200 && owmCode < 300) return 95; // Thunderstorm
  return 0; // Default to clear
}

// Helper function to get weather icon from WMO code
function getWeatherIcon(code) {
  if (code === 0) return '01d';
  if (code <= 3) return '02d';
  if (code <= 48) return '04d';
  if (code <= 67) return '09d';
  if (code <= 77) return '13d';
  if (code <= 82) return '10d';
  if (code <= 86) return '13d';
  return '11d';
}

module.exports = { getCurrentWeather, getForecast };
