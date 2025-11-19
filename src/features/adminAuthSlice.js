import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "https://frolic-backend-1.onrender.com/admin";


const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, 
});


export const loginAdminThunk = createAsyncThunk(
  "admin/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post("/login", { email, password });

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Login failed. Try again."
      );
    }
  }
);


export const registerAdminThunk = createAsyncThunk(
  "admin/register",
  async ({ name, email, password, coordinatorOf }, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post("/register", {
        name,
        email,
        password,
        coordinatorOf,
      });

      return data; 
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Signup failed. Try again."
      );
    }
  }
);


export const logoutAdminThunk = createAsyncThunk(
  "admin/logout",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post("/logout");
      return data.message || "Logged out";
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Logout failed."
      );
    }
  }
);




const initialState = {
  loading: false,
  error: null,
  success: false, 
  adminInfo: null
};

const adminSlice = createSlice({
  name: "adminauth",
  initialState,
  reducers: {
    clearAdminError(state) {
      state.error = null;
    },
    clearAdminSuccess(state) {
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(loginAdminThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAdminThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.adminInfo = action.payload;
        state.success = true;
      })
      .addCase(loginAdminThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // REGISTER
      .addCase(registerAdminThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerAdminThunk.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(registerAdminThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // LOGOUT
      .addCase(logoutAdminThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(logoutAdminThunk.fulfilled, (state) => {
        state.loading = false;
        state.adminInfo = null;
      })
      .addCase(logoutAdminThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearAdminError, clearAdminSuccess } = adminSlice.actions;
export default adminSlice.reducer;








