"use client";
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slice/authSlice';
import loadingReducer from './slice/loadingSlice';
import searchReducer from "./slice/searchSlice";
import eventReducer from "./slice/eventSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    loading: loadingReducer,
    search: searchReducer,
    event: eventReducer

  },
});

export default store;
