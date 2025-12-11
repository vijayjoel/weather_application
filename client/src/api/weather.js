// client/src/api/weather.js
const BASE_URL = import.meta.env.MODE === "production"
  ? "/api/weather"
  : "http://localhost:5000/api/weather";


function buildQuery(params = {}) {
  const qs = new URLSearchParams();
  if (params.lat != null) qs.append("lat", params.lat);
  if (params.lon != null) qs.append("lon", params.lon);
  if (params.city) qs.append("city", params.city);
  return qs.toString();
}

export async function getCurrentWeather(location) {
  const query = buildQuery(location);
  const res = await fetch(`${BASE_URL}/current?${query ? query : ""}`);
  if (!res.ok) throw new Error("Failed to fetch current weather");
  return res.json();
}

export async function getForecast(location) {
  const query = buildQuery(location);
  const res = await fetch(`${BASE_URL}/forecast?${query ? query : ""}`);
  if (!res.ok) throw new Error("Failed to fetch forecast");
  return res.json();
}
