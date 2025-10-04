// src/redux/feesSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Fetch fees (from localStorage mock)
export const fetchFees = createAsyncThunk("fees/fetchFees", async () => {
  const data = JSON.parse(localStorage.getItem("fees") || "[]");
  return data;
});

const feesSlice = createSlice({
  name: "fees",
  initialState: { list: [] },
  reducers: {
    addFee: (state, action) => {
      const newFee = { id: Date.now(), ...action.payload };
      state.list.push(newFee);
      localStorage.setItem("fees", JSON.stringify(state.list));
    },
    updateFee: (state, action) => {
      const index = state.list.findIndex(f => f.id === action.payload.id);
      if (index >= 0) state.list[index] = action.payload;
      localStorage.setItem("fees", JSON.stringify(state.list));
    },
    deleteFee: (state, action) => {
      state.list = state.list.filter(f => f.id !== action.payload);
      localStorage.setItem("fees", JSON.stringify(state.list));
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchFees.fulfilled, (state, action) => {
      state.list = action.payload;
    });
  },
});

export const { addFee, updateFee, deleteFee } = feesSlice.actions;
export default feesSlice.reducer;
