"use client"
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCity } from "@/store/actions";
import { getWeather } from "@/api/api";

export default function AppInitializer({ children }) {
    const dispatch = useDispatch();
    const cities = useSelector(state => state.cities);

    React.useEffect(() => {
        const localStorageCities = JSON.parse(localStorage.getItem("cities") || "[]");
        localStorageCities.forEach(city => {
            if (cities.some(c => c.id === city.id)) return;

            getWeather(city.name)
                .then(weatherData => {
                    dispatch(addCity(weatherData));
                })
                .catch(err => console.error(err));
        });
    }, []);

    return <>{children}</>;
}
