"use client";
import React from "react";
import CityCard from "@/components/CityCard";
import { useSelector } from "react-redux";

export default function CitiesList() {
  const cities = useSelector((state) => state.cities);

  return (
    <section className="cities-list-section">
      <h2>Added cities list:</h2>
      <div className="cities-wrapper">
        {cities.length !== 0 ? (
          cities.map((city) => <CityCard city={city} key={city.id} />)
        ) : (
          <h3>No cities found</h3>
        )}
      </div>
    </section>
  );
}
