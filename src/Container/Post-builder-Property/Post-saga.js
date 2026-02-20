import { put, call, takeLatest } from 'redux-saga/effects';

import {
  PostRequest,
  PostSuccess,
  PostFailure,
} from './Post-slice';
import axios from 'axios';
// import { API_URL } from '../../utils/Api';
import axiosInstance from '../../utils/AxiosConfig'


function* PostPropertySaga(action) {
  // console.log('saga', action.payload)
  try {
    const response = yield axiosInstance.post(
      `createProperty`,
      action.payload,
      {},
    );
    yield put(PostSuccess(response.data));
  } catch (error) {
    yield put(PostFailure(error.message));
  }
}

export function* watchPostProperty() {
  yield takeLatest(PostRequest.type, PostPropertySaga);
}
