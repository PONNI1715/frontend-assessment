import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";

const savedUser = localStorage.getItem("user");

export const store = configureStore({
  reducer: {
    user: userReducer,
  },
  preloadedState: {
    user: {
      user: savedUser ? JSON.parse(savedUser) : null,
    },
  },
});