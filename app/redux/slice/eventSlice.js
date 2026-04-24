import { createSlice } from '@reduxjs/toolkit';

const initialState = null;

const eventSlice = createSlice({
  name: 'event',
  initialState,
  reducers: {
    setEventData(state, action) {
      return action.payload; // Store the event data in Redux
    },
    clearEventData(state) {
      return null; // Clear the event data when needed
    }
  }
});

export const { setEventData, clearEventData } = eventSlice.actions;
export default eventSlice.reducer;
