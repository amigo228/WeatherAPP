"use client";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { ADD_CITY, REMOVE_CITY } from "@/store/actionTypes";
import { updateCity } from "@/store/actions";
import { getWeather } from "@/api/api";
import { ClipLoader } from "react-spinners";
import { useRouter } from "next/navigation";

export default function CityCard({ city, searchMode, setResultCity }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const isExist = useSelector((state) => state.cities).some(
    (c) => c.id === city.id,
  );

  const [isLoading, setIsLoading] = React.useState(false);

  function handleClick(e, action) {
    e.stopPropagation();
    dispatch({ type: action, payload: city });
    searchMode && setResultCity(null);
  }

  async function handleUpdateCity(e) {
    e.stopPropagation();
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    getWeather(city.name)
      .then((weatherData) => {
        dispatch(updateCity(weatherData));
      })
      .catch((err) => console.error(err))
      .finally(() => setIsLoading(false));
  }

  return (
    <div
      className="city-card"
      onClick={!searchMode ? () => router.push(`/city/${city.name}`) : null}
      style={
        searchMode ? { backgroundColor: "rgba(0, 1, 3, 0.65)" } : undefined
      }
    >
      <div className="main-content">
        <div className="meta-data">
          <h2 className="city-name">{city.name.slice(0, 10)}</h2>
          <span className="temperature">{Math.floor(city.main.temp)}°</span>
        </div>
        <div className="img-wrapper">
          <img
            src={`http://openweathermap.org/img/wn/${city.weather[0].icon}@2x.png`}
            alt="logo"
          />
        </div>
      </div>

      <ul className="button-list">
        <li
          className={searchMode && isExist ? "disabled" : ""}
          onClick={(e) => {
            if (searchMode && isExist) return;
            handleClick(e, searchMode ? ADD_CITY : REMOVE_CITY);
          }}
        >
          {searchMode ? (!isExist ? "Add" : "Already added") : "Remove"}
        </li>
        {!searchMode && <li onClick={(e) => handleUpdateCity(e)}>Update</li>}
      </ul>

      {isLoading && (
        <div className="loader-wrapper">
          <ClipLoader size={35} color="#000" />
        </div>
      )}
    </div>
  );
}
