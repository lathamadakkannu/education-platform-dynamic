import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: {
    searchData: "",
    activeSection: "",
  },
  reducers: {
    setSearchData: (state, action) => {
      state.searchData = action.payload;
    },
    setActiveSection: (state, action) => {
      state.activeSection = action.payload;
    },
  },
});

export const { setSearchData, setActiveSection } = searchSlice.actions;
export default searchSlice.reducer;
