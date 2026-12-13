import { createSlice } from "@reduxjs/toolkit";
import { createEmployee, fetchEmployees } from "./employeeThunks";

const initialState = {
  items: [],
  fetchStatus: "idle",
  fetchError: null,
  createStatus: "idle",
  createError: null,
  lastRefreshed: null,
};

const getErrorMessage = (action) =>
  action.error.message || "Something went wrong.";

const employeeSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {
    clearCreateStatus(state) {
      state.createStatus = "idle";
      state.createError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.fetchStatus = "loading";
        state.fetchError = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        const localRecords = state.items.filter((item) => item._local);
        state.items = [...localRecords, ...action.payload];
        state.fetchStatus = "succeeded";
        state.lastRefreshed = new Date().toISOString();
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        if (action.meta.aborted || action.meta.condition) {
          state.fetchStatus = "idle";
          return;
        }
        state.fetchStatus = "failed";
        state.fetchError = getErrorMessage(action);
      })
      .addCase(createEmployee.pending, (state) => {
        state.createStatus = "loading";
        state.createError = null;
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.items.unshift({ ...action.payload, _local: true });
        state.createStatus = "succeeded";
      })
      .addCase(createEmployee.rejected, (state, action) => {
        state.createStatus = "failed";
        state.createError = getErrorMessage(action);
      });
  },
});

export const { clearCreateStatus } = employeeSlice.actions;
export default employeeSlice.reducer;
