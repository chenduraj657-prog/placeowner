import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  propertyDetails: null,
  ownerDetails: null,
  loading: {
    property: false,
    owner: false,
  },
  error: {
    property: null,
    owner: null,
  },
};

const propertyDetailSlice = createSlice({
  name: 'propertyDetail',
  initialState,
  reducers: {
    // Fetch property details
    fetchPropertyDetailsRequest: (state, action) => {
      state.loading.property = true;
      state.error.property = null;
    },
    fetchPropertyDetailsSuccess: (state, action) => {
      state.propertyDetails = action.payload;
      state.loading.property = false;
    },
    fetchPropertyDetailsFailure: (state, action) => {
      state.loading.property = false;
      state.error.property = action.payload;
    },

    // Fetch owner details
    fetchOwnerDetailsRequest: (state, action) => {
      state.loading.owner = true;
      state.error.owner = null;
    },
    fetchOwnerDetailsSuccess: (state, action) => {
      state.ownerDetails = action.payload;
      state.loading.owner = false;
    },
    fetchOwnerDetailsFailure: (state, action) => {
      state.loading.owner = false;
      state.error.owner = action.payload;
    },

    // Clear details
    clearPropertyDetails: (state) => {
      state.propertyDetails = null;
      state.ownerDetails = null;
      state.loading = {
        property: false,
        owner: false,
      };
      state.error = {
        property: null,
        owner: null,
      };
    },
  },
});

export const propertyDetailActions = propertyDetailSlice.actions;
export default propertyDetailSlice.reducer;