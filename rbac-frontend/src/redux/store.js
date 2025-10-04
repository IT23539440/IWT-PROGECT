// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import feesReducer from "./feesSlice";
import studentsReducer from "./studentsSlice";

export const store = configureStore({
  reducer: {
    fees: feesReducer,
    students: studentsReducer,
  },
});
