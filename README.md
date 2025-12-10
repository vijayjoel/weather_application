# Weather Forecasting App

A full-stack weather application with Express backend and React frontend.

## Setup & Running

### 1. Start the Backend Server

```bash
cd server
npm install  # if not already done
npm start
```

The server will run on `http://localhost:5000`

### 2. Start the Frontend (in a new terminal)

```bash
cd client
npm install  # if not already done
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## API Endpoints

- `GET /api/weather/current?lat=<lat>&lon=<lon>&city=<city>` - Get current weather
- `GET /api/weather/forecast?lat=<lat>&lon=<lon>` - Get 5-day forecast
- `GET /health` - Health check

## Features

- Search weather by city name
- Use current geolocation
- Display current weather (temperature, humidity, wind speed)
- Show 5-day forecast
- Responsive design

## Notes

- Get OpenWeatherMap API key from https://openweathermap.org/api
- Add your API key to `server/.env`
- Frontend connects to backend at `http://localhost:5000`
