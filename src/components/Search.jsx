"use client";
import React from "react";

import { getWeather } from "@/api/api";

export default function Search({ setQuery, query, setResultCity }) {
  function fetchCity(event) {
    event.preventDefault();
    const city = query.trim();
    if (!city) return;
    getWeather(city)
      .then((weatherData) => {
        if (weatherData.cod === "404") {
          setResultCity(weatherData.message);
          return;
        }
        setResultCity(weatherData);
        setQuery("");
      })
      .catch((err) => console.error(err));
  }

  return (
    <section className="search-section">
      <form onSubmit={fetchCity} className="form">
        <label htmlFor="search">Find your city forecast</label>
        <div className="input-wrapper">
          <input
            id="search"
            type="text"
            placeholder="Search for city"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            name="search"
          />
          <button type="submit">Search</button>
        </div>
      </form>
    </section>
  );
}
