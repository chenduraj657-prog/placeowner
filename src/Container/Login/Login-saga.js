// src/Container/Login-saga.js
import { put, call, takeEvery } from 'redux-saga/effects';
import { LoginRequest, LoginSuccess, LoginFailure } from './Login-slice';
import axios from 'axios';
import { API_URL } from '../../utils/Api';

function* LoginSaga(action) {
  const url = `${API_URL.api}verifyOtp`;
  try {
    console.log('LoginSaga -> url:', url);
    console.log('LoginSaga -> payload:', action.payload);
    const response = yield call(
      axios.post,
      url,
      action.payload,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );

    console.log('LoginSaga -> response.data:', response.data);
    yield put(LoginSuccess(response.data));
  } catch (error) {
    if (error.response) {
      console.log('LoginSaga -> error.response.status:', error.response.status);
      console.log('LoginSaga -> error.response.data:', error.response.data);
    }
    const message =
      error.response?.data?.message || error.message || 'Login failed';
    yield put(LoginFailure(message));
  }
}

export function* watchloginsaga() {
  yield takeEvery(LoginRequest.type, LoginSaga);
}
