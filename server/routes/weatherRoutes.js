// Weather API routes
// Handles endpoints for fetching weather data

import express from 'express';
import { getCurrentWeather, getForecast } from '../controllers/weatherController.js';

const router = express.Router();

// Get current weather
router.get('/current', getCurrentWeather);

// Get weather forecast
router.get('/forecast', getForecast);

export default router;
