import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  featuredProperties: [],
  flatsForSale: [],
  readyToMoveFlats: [],
  buyProperties: [],
  stats: {
    properties: 0,
    builders: 0,
    clients: 0,
  },
  loading: {
    featured: false,
    flatsForSale: false,
    readyToMove: false,
    buyProperties: false, 
    stats: false,
  },
  error: {
    featured: null,
    flatsForSale: null,
    readyToMove: null,
    buyProperties: null,
    stats: null,
  },
};

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    fetchFeaturedPropertiesRequest: (state) => {
      state.loading.featured = true;
      state.error.featured = null;
    },
    fetchFeaturedPropertiesSuccess: (state, action) => {
      state.featuredProperties = action.payload;
      state.loading.featured = false;
    },
    fetchFeaturedPropertiesFailure: (state, action) => {
      state.loading.featured = false;
      state.error.featured = action.payload;
    },
    fetchFlatsForSaleRequest: (state) => {
      state.loading.flatsForSale = true;
      state.error.flatsForSale = null;
    },
    fetchFlatsForSaleSuccess: (state, action) => {
      state.flatsForSale = action.payload;
      state.loading.flatsForSale = false;
    },
    fetchFlatsForSaleFailure: (state, action) => {
      state.loading.flatsForSale = false;
      state.error.flatsForSale = action.payload;
    },
    fetchReadyToMoveFlatsRequest: (state) => {
      state.loading.readyToMove = true;
      state.error.readyToMove = null;
    },
    fetchReadyToMoveFlatsSuccess: (state, action) => {
      state.readyToMoveFlats = action.payload;
      state.loading.readyToMove = false;
    },
    fetchReadyToMoveFlatsFailure: (state, action) => {
      state.loading.readyToMove = false;
      state.error.readyToMove = action.payload;
    },
    fetchBuyPropertiesRequest: (state) => {
      state.loading.buyProperties = true;
      state.error.buyProperties = null;
    },
    fetchBuyPropertiesSuccess: (state, action) => {
      state.buyProperties = action.payload;
      state.loading.buyProperties = false;
      state.stats.properties = action.payload.length;
    },
    fetchBuyPropertiesFailure: (state, action) => {
      state.loading.buyProperties = false;
      state.error.buyProperties = action.payload;
    },

    fetchStatsRequest: (state) => {
      state.loading.stats = true;
      state.error.stats = null;
    },
    fetchStatsSuccess: (state, action) => {
      state.stats = action.payload;
      state.loading.stats = false;
    },
    fetchStatsFailure: (state, action) => {
      state.loading.stats = false;
      state.error.stats = action.payload;
    },
  },
});

export const homeActions = homeSlice.actions;
export default homeSlice.reducer;