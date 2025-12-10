// Forecast list component
// Displays 5-day forecast from Open-Meteo daily data

import ForecastCard from './ForecastCard'

export default function ForecastList({ data }) {
  if (!data || !data.daily) return null

  const { daily } = data
  const days = daily.time.slice(0, 5)

  return (
    <div className="forecast-list">
      <h3>5-Day Forecast</h3>
      <div className="forecast-grid">
        {days.map((date, index) => (
          <ForecastCard
            key={index}
            date={date}
            tempMax={daily.temperature_2m_max[index]}
            tempMin={daily.temperature_2m_min[index]}
            weatherCode={daily.weather_code[index]}
            precipitation={daily.precipitation_sum[index]}
          />
        ))}
      </div>
    </div>
  )
}
