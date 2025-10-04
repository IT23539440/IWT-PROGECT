// src/redux/studentsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getStudents } from '../api'; // make sure this exists in ../api.js

// Async thunk to fetch students
export const fetchStudents = createAsyncThunk(
  'students/fetchStudents',
  async () => {
    const response = await getStudents(); // call your API function
    return response;
  }
);

const studentsSlice = createSlice({
  name: 'students',
  initialState: {
    students: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.students = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default studentsSlice.reducer;
