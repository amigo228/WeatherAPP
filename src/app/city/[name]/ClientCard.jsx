"use client";
import React from "react";

import { useSelector } from "react-redux";
import Header from "@/components/Header";

export default function ClientCard({ name }) {
  const city = useSelector((state) => state.cities).filter(
    (c) => c.name === name,
  )[0];
  console.log(city);

  return (
    <>
      <Header />
      {city ? (
        <section className="card-details-section">
          <div className="metadata-wrapper">
            <div className="metadata-wrapper-item">
              <h2>{city.name}</h2>
              <div className="weather-info">
                <span>{Math.ceil(city.main.temp)}°</span>
                <span>{city.weather[0].main}</span>
              </div>
            </div>
            <div className="metadata-wrapper-item">
              <span>
                Sun 63° 57°
                <br />
                Air quality : 20 - Good
              </span>
            </div>
          </div>

          <h3>Weather details</h3>

          <ul className="details-wrapper">
            <li>
              <span>Feels like</span> <span>{city.main.feels_like}°</span>
            </li>
            <li>
              <span>Level</span> <span>{city.main.grnd_level}</span>
            </li>
            <li>
              <span>Humidity </span>
              <span>{city.main.humidity}%</span>
            </li>
            <li>
              <span>Pressure </span>
              <span>{city.main.pressure}</span>
            </li>
            <li>
              <span>Sea level</span> <span>{city.main.sea_level}</span>
            </li>
            <li>
              <span>Temp </span>
              <span>{city.main.temp}°</span>
            </li>
            <li>
              <span>Max </span>
              <span>{city.main.temp_max}°</span>
            </li>
            <li>
              <span>Min </span>
              <span>{city.main.temp_min}°</span>
            </li>
          </ul>
        </section>
      ) : (
        <h1 className="not-found">Not found</h1>
      )}
    </>
  );
}
