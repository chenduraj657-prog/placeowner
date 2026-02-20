import { call, put, takeLatest } from 'redux-saga/effects';
import { propertyDetailActions } from './PropertyDetail-slice';
import axiosInstance from '../../utils/AxiosConfig';

// Fetch property details (you might need a separate endpoint for this)
function* fetchPropertyDetails(action) {
  try {
    const { propertyId } = action.payload;
    // You might need to create this endpoint or use existing ones
    // For now, we'll use a mock approach
    const response = yield call(
      axiosInstance.get,
      `/getPropertyById/${propertyId}` // Create this endpoint or use appropriate one
    );
    
    if (response.data.success) {
      yield put(propertyDetailActions.fetchPropertyDetailsSuccess(response.data.data));
    } else {
      throw new Error('Failed to fetch property details');
    }
  } catch (error) {
    yield put(
      propertyDetailActions.fetchPropertyDetailsFailure(
        error.response?.data?.message || error.message
      )
    );
  }
}

// Fetch owner details
function* fetchOwnerDetails(action) {
  try {
    const { ownerId } = action.payload;
    const response = yield call(
      axiosInstance.get,
      `/getPropertyowner/${ownerId}`
    );
    
    if (response.data.success) {
      yield put(propertyDetailActions.fetchOwnerDetailsSuccess(response.data.data));
    } else {
      throw new Error('Failed to fetch owner details');
    }
  } catch (error) {
    // Handle 401 error specifically
    if (error.response?.status === 401) {
      yield put(
        propertyDetailActions.fetchOwnerDetailsFailure(
          'Authentication required. Please login to view owner details.'
        )
      );
    } else {
      yield put(
        propertyDetailActions.fetchOwnerDetailsFailure(
          error.response?.data?.message || error.message
        )
      );
    }
  }
}

// Watchers
export function* watchFetchPropertyDetails() {
  yield takeLatest(propertyDetailActions.fetchPropertyDetailsRequest.type, fetchPropertyDetails);
}

export function* watchFetchOwnerDetails() {
  yield takeLatest(propertyDetailActions.fetchOwnerDetailsRequest.type, fetchOwnerDetails);
}