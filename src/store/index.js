import { configureStore } from "@reduxjs/toolkit";
import { citiesReducer } from "./citiesReducer";

const store = configureStore({
  reducer: citiesReducer,
});

export { store };
