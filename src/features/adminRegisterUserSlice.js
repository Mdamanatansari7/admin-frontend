import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "https://frolic-backend-1.onrender.com/admin/register/user"; // change if needed

export const adminRegisterUserThunk = createAsyncThunk(
  "admin/registerUser",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axios.post(API, formData,{withCredentials:true});
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Registration failed");
    }
  }
);

const adminRegisterUserSlice = createSlice({
  name: "adminRegisterUser",
  initialState: {
    loading: false,
    success: null,
    error: null,
  },
  reducers: {
    clearRegisterState(state) {
      state.success = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(adminRegisterUserThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(adminRegisterUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message;
      })
      .addCase(adminRegisterUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearRegisterState } = adminRegisterUserSlice.actions;
export default adminRegisterUserSlice.reducer;
