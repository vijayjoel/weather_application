// Current weather card component
// Displays current temperature, humidity, wind, and weather icon

export default function CurrentWeatherCard({ data, location }) {
  if (!data) return null

  const { main, weather, wind } = data
  const temp = Math.round(main.temp)
  const icon = weather[0].icon
  const description = weather[0].main

  return (
    <div className="current-card">
      <div className="row">
        <img
          src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
          alt={description}
          className="icon"
        />
        <div>
          <h2 style={{ margin: 0, marginBottom: "8px", color: "#2d3748" }}>
            {location}
          </h2>
          <p className="current-details">
            <strong>{temp}°C</strong> • {description}
          </p>
          <p className="current-details">
            Humidity: <strong>{main.humidity}%</strong> | Wind: <strong>{wind.speed} m/s</strong>
          </p>
        </div>
      </div>
    </div>
  )
}
