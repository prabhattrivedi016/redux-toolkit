import { configureStore } from "@reduxjs/toolkit";
import favRoleReducer from "./Features/favRoleSlice";
export const store = configureStore({
  reducer: {
    favRole: favRoleReducer,
  },
});
