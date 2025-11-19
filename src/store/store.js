import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/adminAuthSlice";
import participantsReducer from "../features/participantsSlice";
import scheduleReducer from "../features/scheduleSlice";
import adminProfileReducer from "../features/adminProfileSlice"
import adminRegisterUserReducer from "../features/adminRegisterUserSlice"
const store = configureStore({
  reducer: {
    adminauth: authReducer,
    participants:participantsReducer,
    schedule:scheduleReducer,
    adminProfile:adminProfileReducer,
    adminRegisterUser:adminRegisterUserReducer,
  },
});

export default store;
