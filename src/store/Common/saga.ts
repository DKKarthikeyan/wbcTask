import { call, put, takeLatest } from "redux-saga/effects";
import { COMMON_TYPE } from "./actionType";
import type { SagaIterator } from "redux-saga";
import { errorFileDelete, errorFileFetch, errorFileUpload, successFileDelete, successFileFetch, successFileUpload } from "./action";
import { Paths } from "../../Api/api";

function* PutFileUpload(action: any): SagaIterator {
  try {
    const { file, personId, fileType,person } = action.payload;

    const formData = new FormData();
    formData.append("formFile", file);

    yield call(() => Paths.putFileUpload({ personId, fileType, formData,person }));
    yield put(successFileUpload());
  } catch (error: any) {
    yield put(errorFileUpload(error.message));
  }
}

function* GetFileFetch(action: any): SagaIterator {
  try {
    const response = yield call(() => Paths.getFileFetch(action.payload));
    yield put(successFileFetch(response.data));
  } catch (error: any) {
    yield put(errorFileFetch(error.message));
  }
}

function* DeleteFile(action: any): SagaIterator {
  try {
    yield call(() => Paths.deleteFile(action.payload));
    yield put(successFileDelete());
  } catch (error: any) {
    yield put(errorFileDelete(error.message));
  }
}



export default function* commonSaga() {
      yield takeLatest(COMMON_TYPE.INITIATE_FILE_UPLOAD, PutFileUpload);
  yield takeLatest(COMMON_TYPE.INITIATE_FILE_FETCH, GetFileFetch);
  yield takeLatest(COMMON_TYPE.INITIATE_FILE_DELETE, DeleteFile);

}