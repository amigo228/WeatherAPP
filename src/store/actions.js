import { ADD_CITY, UPDATE_CITY } from "@/store/actionTypes";
import { createAction } from "@reduxjs/toolkit";

export const addCity = createAction(ADD_CITY);
export const updateCity = createAction(UPDATE_CITY);
