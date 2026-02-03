import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
  name: "filters",
  initialState: {
    status: "all", // all, completed, pending
    priority: "all" // all, high, medium, low
  },
  reducers: {
    setStatusFilter: (state, action) => { state.status = action.payload; },
    setPriorityFilter: (state, action) => { state.priority = action.payload; }
  }
});

export const { setStatusFilter, setPriorityFilter } = filtersSlice.actions;
export default filtersSlice.reducer;
