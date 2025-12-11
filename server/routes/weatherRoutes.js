// Weather API routes
// Handles endpoints for fetching weather data

const express = require('express');
const { getCurrentWeather, getForecast } = require('../controllers/weatherController.js');

const router = express.Router();

// Get current weather
router.get('/current', getCurrentWeather);

// Get weather forecast
router.get('/forecast', getForecast);

module.exports = router;
