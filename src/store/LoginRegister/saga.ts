import { call, put, takeLatest } from "redux-saga/effects";
import { REGISTERLOGINTYPE } from "./actionTypes";
import { Paths } from "../../Api/api";
import type { SagaIterator } from "redux-saga";
import {
  errorFetchUser,
  errorFetchLoggedInUser,
  errorPatchToken,
  successFetchLoggedInUser,
  successFetchUser,
  successPatchToken,
  successPatchUserPassword,
  errorPatchUserPassword,
  successPostUser,
  errorPostUser,
} from "../action";
import type { postUserAction } from "../../Type/Register/postUserAction";
import type {
  patchUserPasswordAction,
  patchUserTokenAction,
} from "../../Type/Login/PatchUser";

function* FetchUser(): SagaIterator {
  try {
    const response = yield call(() => Paths.getUsersDetails());

    yield put(successFetchUser(response.data));
  } catch (error: any) {
    yield put(errorFetchUser(error.message));
  }
}

function* PostUser(action: postUserAction): SagaIterator {
  try {
    const response = yield call(() => Paths.postUserDetails(action.payload));
    yield put(successPostUser(response.data));
  } catch (error: any) {
    yield put(errorPostUser(error.message));
  }
}

function* PatchUserToken(action: patchUserTokenAction): SagaIterator {
  try {
    const response = yield call(() => Paths.patchUserToken(action.payload));

    yield put(successPatchToken(response.data));
  } catch (error: any) {
    yield put(errorPatchToken(error.message));
  }
}

function* PatchResetPassword(action: patchUserPasswordAction): SagaIterator {
  try {
    const response = yield call(() => Paths.patchUserPassword(action.payload));
    yield put(successPatchUserPassword(response.data));
  } catch (error: any) {
    yield put(errorPatchUserPassword(error.message));
  }
}

function* FetchLoggedInUser(action: any): SagaIterator {
  try {
    const response = yield call(() =>
      Paths.getLoggedInUserDetails(action.payload)
    );
    yield put(successFetchLoggedInUser(response.data[0]));
  } catch (error: any) {
    yield put(errorFetchLoggedInUser(error.message));
  }
}

export default function* registerLoginSaga() {
  yield takeLatest(REGISTERLOGINTYPE.INITIATE_FETCH_USERS, FetchUser);
  yield takeLatest(REGISTERLOGINTYPE.INITIATE_PATCH_USER_TOKEN, PatchUserToken);
  yield takeLatest(REGISTERLOGINTYPE.INITIATE_POST_USER, PostUser);
  yield takeLatest(
    REGISTERLOGINTYPE.INITIATE_PATCH_USER_PASSWORD,
    PatchResetPassword
  );
  yield takeLatest(
    REGISTERLOGINTYPE.INITIATE_FETCH_LOGGEDIN_USER,
    FetchLoggedInUser
  );
}
