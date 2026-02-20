import { createSlice } from '@reduxjs/toolkit';

const Registersclice = createSlice({
  name: 'login',
  initialState: {
    Registerloading: false,
    Register: null,
    Registererror: null,

    getRoleLoading: false,
    Roledata: null,
    getRoleError: null,
  },
  reducers: {
    RegisterRequest: state => {
      state.Registerloading = true;
      state.Registererror = null;
    },
    RegisterSuccess: (state, action) => {
      state.Registerloading = false;
      state.Register = action.payload;
    },
    RegisterFailure: (state, action) => {
      state.Registerloading = false;
      state.Registererror = action.payload;
    },
    getRoleRequest: state => {
      state.getRoleLoading = true;
      state.getRoleError = null;
    },
    getRoleSuccess: (state, action) => {
      state.getRoleLoading = false;
      state.Roledata = action.payload;
    },
    getRoleFailure: (state, action) => {
      state.getRoleLoading = false;
      state.getRoleError = action.payload;
    },
  },
});

export const {
  RegisterRequest,
  RegisterSuccess,
  RegisterFailure,
  getRoleRequest,
  getRoleSuccess,
  getRoleFailure,
} = Registersclice.actions;

export default Registersclice.reducer;
