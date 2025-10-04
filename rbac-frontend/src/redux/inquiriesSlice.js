import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../axiosInstance";

// Fetch all inquiries for logged-in student
export const fetchInquiries = createAsyncThunk(
  "inquiries/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      
      const res = await api.get("/inquiries/student", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (err) {
      console.error("Fetch inquiries error:", err);
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

// Add a new inquiry
export const addInquiry = createAsyncThunk(
  "inquiries/add",
  async (inquiryData, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      
      const res = await api.post("/inquiries/student", inquiryData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (err) {
      console.error("Add inquiry error:", err);
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

// Update inquiry
export const updateInquiry = createAsyncThunk(
  "inquiries/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      
      const res = await api.put(`/inquiries/${id}`, data, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (err) {
      console.error("Update inquiry error:", err);
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

// Delete inquiry
export const deleteInquiry = createAsyncThunk(
  "inquiries/delete",
  async (id, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("No authentication token found");
      }
      
      await api.delete(`/inquiries/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return id;
    } catch (err) {
      console.error("Delete inquiry error:", err);
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

const inquiriesSlice = createSlice({
  name: "inquiries",
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInquiries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInquiries.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchInquiries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch inquiries";
      })
      .addCase(addInquiry.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      })
      .addCase(updateInquiry.fulfilled, (state, action) => {
        const index = state.list.findIndex((inq) => inq._id === action.payload._id);
        if (index !== -1) state.list[index] = action.payload;
      })
      .addCase(deleteInquiry.fulfilled, (state, action) => {
        state.list = state.list.filter((inq) => inq._id !== action.payload);
      });
  },
});

export default inquiriesSlice.reducer;

