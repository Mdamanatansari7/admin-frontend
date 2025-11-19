



import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://frolic-backend-1.onrender.com/admin/schedule";

const config = {
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
};

// GET all schedules
export const fetchSchedulesThunk = createAsyncThunk(
  "schedule/fetchAll",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(`${API_URL}/getallschedules`, config);
      return res.data.schedules || res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err?.response?.data?.message || err.message
      );
    }
  }
);

// CREATE schedule
export const createScheduleThunk = createAsyncThunk(
  "schedule/create",
  async (data, thunkAPI) => {
    try {
      const res = await axios.post(`${API_URL}/create`, data, config);
      return res.data; // {message, schedule}
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err?.response?.data?.message || err.message
      );
    }
  }
);

// UPDATE schedule
export const updateScheduleThunk = createAsyncThunk(
  "schedule/update",
  async ({ id, updates }, thunkAPI) => {
    try {
      const res = await axios.put(`${API_URL}/update/${id}`, updates, config);
      return res.data; // {message, schedule}
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err?.response?.data?.message || err.message
      );
    }
  }
);

// DELETE schedule
export const deleteScheduleThunk = createAsyncThunk(
  "schedule/delete",
  async (id, thunkAPI) => {
    try {
      const res = await axios.delete(`${API_URL}/delete/${id}`, config);
      return { id, ...res.data }; // {message}
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err?.response?.data?.message || err.message
      );
    }
  }
);

const scheduleSlice = createSlice({
  name: "schedule",
  initialState: {
    schedules: [],
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearScheduleError: (state) => {
      state.error = null;
    },
    clearScheduleSuccess: (state) => {
      state.successMessage = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // FETCH ALL
      .addCase(fetchSchedulesThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSchedulesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.schedules = action.payload;
      })
      .addCase(fetchSchedulesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // CREATE
      .addCase(createScheduleThunk.fulfilled, (state, action) => {
        state.schedules.unshift(action.payload.schedule);
        state.successMessage = action.payload.message;
      })
      .addCase(createScheduleThunk.rejected, (state, action) => {
        state.error = action.payload;
      })

      // UPDATE
      .addCase(updateScheduleThunk.fulfilled, (state, action) => {
        const updated = action.payload.schedule;
        state.schedules = state.schedules.map((sch) =>
          sch._id === updated._id ? updated : sch
        );
        state.successMessage = action.payload.message;
      })
      .addCase(updateScheduleThunk.rejected, (state, action) => {
        state.error = action.payload;
      })

      // DELETE
      .addCase(deleteScheduleThunk.fulfilled, (state, action) => {
        state.schedules = state.schedules.filter(
          (sch) => sch._id !== action.payload.id
        );
        state.successMessage = action.payload.message;
      })
      .addCase(deleteScheduleThunk.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearScheduleError, clearScheduleSuccess } =
  scheduleSlice.actions;

export default scheduleSlice.reducer;
