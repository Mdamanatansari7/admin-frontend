// features/participantsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://frolic-backend-1.onrender.com/admin/dashboard",
  withCredentials: true,
});

// GET /admin/getallusers
export const fetchUsersThunk = createAsyncThunk(
  "participants/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/getallusers");
      return data; 
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch users"
      );
    }
  }
);

// PATCH /admin/updatestatus/:id
export const updateUserStatusThunk = createAsyncThunk(
  "participants/updateStatus",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.put(`/updatestatus/${id}`);
      return data.updatedUser;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update status"
      );
    }
  }
);

// DELETE /admin/deleteuser/:id
export const deleteUserThunk = createAsyncThunk(
  "participants/deleteUser",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.delete(`/deletestatus/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete user"
      );
    }
  }
);


const initialState = {
  users: [],
  loading: false,
  error: null,
  success: null
};

const participantsSlice = createSlice({
  name: "participants",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // FETCH
      .addCase(fetchUsersThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsersThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload || [];
      })
      .addCase(fetchUsersThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // UPDATE STATUS
      .addCase(updateUserStatusThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserStatusThunk.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload;
        console.log(updated);
        state.users = state.users.map((u) =>
          u._id === updated._id ? { ...u, ...updated } : u

        );
        state.success = "User status updated successfully";
      })
      .addCase(updateUserStatusThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // DELETE USER
      .addCase(deleteUserThunk.pending, (state) => {
        state.error = null;
        state.loading = true;
      })
      .addCase(deleteUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        const id = action.payload;
        state.users = state.users.filter((u) => u._id !== id);
        state.success = "User deleted successfully";
      })
      .addCase(deleteUserThunk.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      });
  },
});

export default participantsSlice.reducer;
