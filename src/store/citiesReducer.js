import { createReducer } from "@reduxjs/toolkit";
import { ADD_CITY, REMOVE_CITY, UPDATE_CITY } from "@/store/actionTypes";

const initialState = {
  cities: [],
};

export const citiesReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(ADD_CITY, (state, action) => {
      state.cities.push(action.payload);
      localStorage.setItem("cities", JSON.stringify(state.cities));
    })
    .addCase(REMOVE_CITY, (state, action) => {
      state.cities = state.cities.filter(
        (city) => city.id !== action.payload.id,
      );
      localStorage.setItem("cities", JSON.stringify(state.cities));
    })
    .addCase(UPDATE_CITY, (state, action) => {
      const city = state.cities.find((c) => c.name === action.payload.name);
      if (city) {
        Object.assign(city, action.payload);
      }
    });
});
