// Forecast card component
// Displays single-day forecast with min/max temp and weather code

export default function ForecastCard({ date, tempMax, tempMin, weatherCode, precipitation }) {
  const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'short' })

  // Simple weather code to emoji mapping
  const getWeatherEmoji = (code) => {
    if (code === 0) return '☀️'
    if (code === 1 || code === 2) return '⛅'
    if (code === 3) return '☁️'
    if (code === 45 || code === 48) return '🌫️'
    if (code >= 51 && code <= 67) return '🌧️'
    if (code >= 80 && code <= 82) return '🌧️'
    if (code >= 85 && code <= 86) return '❄️'
    if (code >= 71 && code <= 77) return '❄️'
    if (code >= 80 && code <= 82) return '🌧️'
    if (code >= 90 && code <= 99) return '⛈️'
    return '🌤️'
  }

  const avgTemp = (tempMax + tempMin) / 2;

  return (
    <div className="forecast-card">
      <p className="day">{dayName}</p>
      <p className="emoji">{getWeatherEmoji(weatherCode)}</p>
      <div className="temps">
        <p className="temp-avg">{Math.round(avgTemp)}°</p>
      </div>
      {precipitation > 0 && <p className="precipitation">💧 {precipitation}mm</p>}
    </div>
  )
}
