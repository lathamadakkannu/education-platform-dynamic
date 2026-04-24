import { createSlice } from '@reduxjs/toolkit';

const loadingSlice = createSlice({
  name: 'loading',
  initialState: { isLoading: false },
  reducers: {
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const selectIsLoading = (state) => state.loading.isLoading; // Ensure this is exported
export const { setLoading } = loadingSlice.actions;
export default loadingSlice.reducer;
