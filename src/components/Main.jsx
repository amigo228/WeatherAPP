"use client";
import React from "react";

import Search from "@/components/Search";
import CitiesList from "@/components/CitiesList";
import CityCard from "@/components/CityCard";

export default function Main() {
  const [query, setQuery] = React.useState("");
  const [resultCity, setResultCity] = React.useState(null);

  return (
    <main className="main">
      <Search setQuery={setQuery} query={query} setResultCity={setResultCity} />
      <section className="search-result-section">
        {resultCity && typeof resultCity !== "string" ? (
          <CityCard
            city={resultCity}
            searchMode={true}
            setResultCity={setResultCity}
          />
        ) : typeof resultCity === "string" ? (
          resultCity
        ) : (
          <h2>Try to find something goof!</h2>
        )}
      </section>
      <CitiesList />
    </main>
  );
}
