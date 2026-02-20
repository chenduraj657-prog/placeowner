import { put, call, takeLatest } from 'redux-saga/effects';

import {
  RegisterRequest,
  RegisterSuccess,
  RegisterFailure,
  getRoleRequest,
  getRoleSuccess,
  getRoleFailure
} from './Register-slice';
import axios from 'axios';
import { API_URL } from '../../utils/Api';

function* RegisterSaga(action) {
  // console.log('saga', action.payload)
  try {
    const response = yield axios.post(
      `${API_URL.api}signupUser`,
      action.payload,
      {},
    );
    yield put(RegisterSuccess(response.data));
  } catch (error) {
    yield put(RegisterFailure(error.message));
  }
}

export function* watchRegisterlogin() {
  yield takeLatest(RegisterRequest.type, RegisterSaga);
}

function* getRoleSaga(action) {
  try {
    const response = yield axios.get(
      `${API_URL.api}getRoles`,
      action.payload,
      {},
    );
    yield put(getRoleSuccess(response.data));
  } catch (error) {
    yield put(getRoleFailure(error.message));
  }
}

export function* watchgetRole() {
  yield takeLatest(getRoleRequest.type, getRoleSaga);
}
