import { createSlice } from "@reduxjs/toolkit";

const loginsclice = createSlice({
  name: "login",
  initialState: {
    loading: false,
    logindata: null,
    error: null,
  },
  reducers: {
    LoginRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    LoginSuccess: (state, action) => {
      state.loading = false;
      state.logindata = action.payload;
    },
    LoginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { LoginRequest, LoginSuccess, LoginFailure } =
  loginsclice.actions;

export default loginsclice.reducer;
