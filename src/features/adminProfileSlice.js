// src/features/adminProfileSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Backend base URL for admin routes
const BASE_URL = "https://frolic-backend-1.onrender.com/admin";

// Axios instance with credentials enabled (cookies/session)
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

// GET /admin/profile  -> returns req.admin
export const getAdminProfileThunk = createAsyncThunk(
  "admin/getProfile",
  async (_, { rejectWithValue }) => {

    try {
      const { data } = await axiosInstance.get("/profile"); // <-- change if route different
      // data is req.admin
      console.log(data)
      return data;
    } catch (error) {
        if (error?.response?.status === 401) {
          return rejectWithValue("Not authorized")
        }
        return rejectWithValue(
          error?.response?.data?.message || "Failed to fetch admin profile."
        );
      }
  }
);

const initialState = {
  admin: null,       // holds req.admin object
  loading: false,
  error: null,
};

const adminProfileSlice = createSlice({
  name: "adminProfile",
  initialState,
  reducers: {
    clearAdminError(state) {
      state.error = null;
    },
    resetAdminProfileState(state) {
      state.admin = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAdminProfileThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAdminProfileThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.admin = action.payload; // req.admin
        state.error = null;

      })
      .addCase(getAdminProfileThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.admin = null;
      });
  },
});

export const { clearAdminError, resetAdminProfileState } =
  adminProfileSlice.actions;

export default adminProfileSlice.reducer;
