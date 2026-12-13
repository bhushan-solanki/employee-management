import { createAsyncThunk } from "@reduxjs/toolkit";
import { getEmployees, postEmployee } from "../../services/employeeService";

export const fetchEmployees = createAsyncThunk(
  "employees/fetchAll",
  async (_, { signal }) => getEmployees(signal),
  {
    condition: (_, { getState }) =>
      getState().employees.fetchStatus !== "loading",
  },
);

export const createEmployee = createAsyncThunk(
  "employees/create",
  async (employee, { signal }) => postEmployee(employee, signal),
);
