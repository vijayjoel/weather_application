// SearchBar.jsx - city input + "Use My Location" button
import React, { useState } from "react";

export default function SearchBar({ onLocationSelect }) {
  const [city, setCity] = useState("");
  const [searching, setSearching] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    
    setSearching(true);
    try {
      // Geocode city name using Open-Meteo Geocoding API
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city.trim())}&count=1&language=en&format=json`
      );
      const data = await response.json();
      
      if (data.results && data.results.length > 0) {
        const { latitude, longitude, name } = data.results[0];
        onLocationSelect({
          city: name,
          lat: latitude,
          lon: longitude,
        });
        // Keep the city name in the input field
        setCity(name);
      } else {
        alert("City not found. Please try another search.");
      }
    } catch (error) {
      console.error("Geocoding error:", error);
      alert("Failed to search for city. Please try again.");
    } finally {
      setSearching(false);
    }
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported in this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        onLocationSelect({
          city: "",
          lat: latitude,
          lon: longitude,
        });
      },
      () => {
        alert("Could not get your location.");
      }
    );
  };

  return (
    <form className="search-row" onSubmit={handleSubmit}>
      <input
        className="search-input"
        type="text"
        placeholder="Search by city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button type="submit" className="btn btn-search" disabled={searching}>
        {searching ? "Searching..." : "Search"}
      </button>
      <button
        type="button"
        className="btn btn-location"
        onClick={handleUseMyLocation}
      >
        Use My Location
      </button>
    </form>
  );
}
