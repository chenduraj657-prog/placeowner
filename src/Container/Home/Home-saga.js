import { call, put, takeLatest, all } from 'redux-saga/effects';
import { homeActions } from './Home-slice';
import axiosInstance from '../../utils/AxiosConfig';

// Fetch Buy Properties
function* fetchBuyProperties() {
  try {
    const response = yield call(
      axiosInstance.get,
      '/getBuyProperties'
    );
    
    if (response.data.success) {
      yield put(homeActions.fetchBuyPropertiesSuccess(response.data.data));
    } else {
      throw new Error('Failed to fetch buy properties');
    }
  } catch (error) {
    yield put(
      homeActions.fetchBuyPropertiesFailure(
        error.response?.data?.message || error.message
      )
    );
  }
}

// Fetch Flats for Sale
function* fetchFlatsForSale() {
  try {
    const response = yield call(
      axiosInstance.get,
      '/getFlatsForSale'
    );
    
    if (response.data.success) {
      yield put(homeActions.fetchFlatsForSaleSuccess(response.data.data));
    } else {
      throw new Error('Failed to fetch flats for sale');
    }
  } catch (error) {
    yield put(
      homeActions.fetchFlatsForSaleFailure(
        error.response?.data?.message || error.message
      )
    );
  }
}

// Fetch Ready to Move Flats
function* fetchReadyToMoveFlats() {
  try {
    const response = yield call(
      axiosInstance.get,
      '/getReadyToMoveFlats'
    );
    
    if (response.data.success) {
      yield put(homeActions.fetchReadyToMoveFlatsSuccess(response.data.data));
    } else {
      throw new Error('Failed to fetch ready to move flats');
    }
  } catch (error) {
    yield put(
      homeActions.fetchReadyToMoveFlatsFailure(
        error.response?.data?.message || error.message
      )
    );
  }
}

function* fetchFeaturedProperties() {
  try {
    const response = yield call(
      axiosInstance.get,
      '/getRentProperties?limit=5'
    );
    
    if (response.data.success) {
      yield put(homeActions.fetchFeaturedPropertiesSuccess(response.data.data));
    } else {
      throw new Error('Failed to fetch properties');
    }
  } catch (error) {
    yield put(
      homeActions.fetchFeaturedPropertiesFailure(
        error.response?.data?.message || error.message
      )
    );
  }
}

// Fetch Stats
function* fetchStats() {
  try {
    // Fetch all property types for stats
    const [rentResponse, saleResponse, readyToMoveResponse, buyResponse] = yield all([
      call(axiosInstance.get, '/getRentProperties'),
      call(axiosInstance.get, '/getFlatsForSale'),
      call(axiosInstance.get, '/getReadyToMoveFlats'),
      call(axiosInstance.get, '/getBuyProperties'),
    ]);

    const totalProperties = 
      (rentResponse.data?.count || 0) + 
      (saleResponse.data?.count || 0) + 
      (readyToMoveResponse.data?.count || 0) +
      (buyResponse.data?.count || 0);
    
    const stats = {
      properties: totalProperties || 250,
      builders: 100, // You can replace with actual API call
      clients: 1000, // You can replace with actual API call
    };
    
    yield put(homeActions.fetchStatsSuccess(stats));
  } catch (error) {
    // Fallback to default stats if API fails
    yield put(
      homeActions.fetchStatsSuccess({
        properties: 250,
        builders: 100,
        clients: 1000,
      })
    );
  }
}

// Watchers
export function* watchFetchBuyProperties() {
  yield takeLatest(homeActions.fetchBuyPropertiesRequest.type, fetchBuyProperties);
}

export function* watchFetchFlatsForSale() {
  yield takeLatest(homeActions.fetchFlatsForSaleRequest.type, fetchFlatsForSale);
}

export function* watchFetchReadyToMoveFlats() {
  yield takeLatest(homeActions.fetchReadyToMoveFlatsRequest.type, fetchReadyToMoveFlats);
}

export function* watchFetchFeaturedProperties() {
  yield takeLatest(homeActions.fetchFeaturedPropertiesRequest.type, fetchFeaturedProperties);
}

export function* watchFetchStats() {
  yield takeLatest(homeActions.fetchStatsRequest.type, fetchStats);
}