import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

//api call
export const fetchUserRoles = createAsyncThunk(
  "roles/fetchUserRoles",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        "http://103.217.247.236/HISWEBAPI/api/User/getUserRoles",
        { params: { branchId: localStorage.getItem("branchId") } }
      );
      return response?.data?.data?.filter((role) => role?.isFavoriteRole) || [];
    } catch (error) {
      return rejectWithValue(error?.response?.data || error?.message);
    }
  }
);

//slice
const roleSlice = createSlice({
  name: "roles",
  initialState: {
    roles: [],
    loading: false,
    error: null,
  },
  reducers: {
    toggleFavoriteLocal: (state, action) => {
      const roleId = action.payload;
      const role = state.roles.find((r) => r.roleId === roleId);
      if (role) {
        role.isFavoriteRole = !role.isFavoriteRole;
      }
    },
    resetRoles: (state) => {
      state.roles = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserRoles.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserRoles.fulfilled, (state, action) => {
        state.loading = false;
        state.roles = action.payload;
      })
      .addCase(fetchUserRoles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export const { toggleFavoriteLocal, resetRoles } = roleSlice.actions;
export default roleSlice.reducer;
