import { call, put, takeLatest } from "redux-saga/effects";
import { CUSTOMER_TYPE } from "./actionType";
import type { SagaIterator } from "redux-saga";
import {
  errorCustomerFetch,
  errorCustomerItemFetch,
  errorCustomerItemPut,
  errorCustomerPost,
  errorDeleteCustomerItem,
  errorTaxListFetch,
  setFetchedCustomerEditDetails,
  setToastMessage,
  successCustomerFetch,
  successCustomerItemFetch,
  successCustomerItemPut,
  successCustomerPost,
  successDeleteCustomerItem,
  
  successTaxListFetch,
} from "./action";
import { Paths } from "../../Api/api";
import { initiateFileUpload } from "../action";

function* FetchCustomer(action: any): SagaIterator {
  try {
    const response = yield call(() => Paths.getCustomerDetails(action.payload));

    yield put(successCustomerFetch(response.data));
  } catch (error: any) {
    yield put(errorCustomerFetch(error.message));
  }
}

function* FetchCustomerItem(action: any): SagaIterator {
  try {
    const response = yield call(() =>
      Paths.getPersonItemDetails(action.payload)
    );

    yield put(successCustomerItemFetch(response.data));
    yield put(
      setFetchedCustomerEditDetails({
        name: response.data.user?.name ?? "",
        userName: response.data.user?.userName ?? "",
        email: response.data.user?.email ?? "",
        phoneNumber: response.data.user?.phoneNumber ?? "",
        gstNumber: response.data.user?.extraProperties?.GstNumber ?? "",
        taxTypeId: response.data.taxTypeId ?? 0,
        alternateNumber: response.data.alternateNumber ?? "",
        sendSms: response.data.user?.extraProperties?.SendSms ?? false,
        sendEmail: response.data.user?.extraProperties?.SendEmail ?? false,
        sendWhatsapp:
          response.data.user?.extraProperties?.SendWhatsapp ?? false,
        isActive: response.data.user?.isActive ?? false,
        isVerfied: response.data.user?.extraProperties?.IsVerfied ?? false,
        lockoutEnabled: response.data.user?.lockoutEnabled ?? false,
        feedbackRequired: response.data.feedbackRequired ?? false,
        address: response.data.user?.extraProperties?.Address ?? "",
        dateOfBirth:
          response.data.user?.extraProperties?.DateOfBirth?.split("T")[0] ?? "",
        weddingDate:
          response.data.user?.extraProperties?.WeddingDate?.split("T")[0] ?? "",
      })
    );
  } catch (error: any) {
    yield put(errorCustomerItemFetch(error.message));
  }
}

function* PutCustomerItem(action: any): SagaIterator {
  try {
    const response = yield call(() =>
      Paths.putCustomerItemDetails(action.payload)
    );

    yield put(successCustomerItemPut(response.data));
  } catch (error: any) {
    yield put(errorCustomerItemPut(error.message));
  }
}

function* PostCustomer(action: any): SagaIterator {
  try {
 const {uploadedFile,personDetails,person}=action.payload;
    const response = yield call(() =>
      Paths.postPersonDetails({personDetails,person})
    );

    yield put(successCustomerPost(response.data));
    yield put(setToastMessage({msg:"Customer Created Successfully",type:"successPost"}));

    if (uploadedFile) {
      yield put(
        initiateFileUpload({
          file: uploadedFile,
          personId: response.data.id,
          fileType: "Profile",
          person:"customer"
        })
      );
    }
  } catch (error: any) {
    console.log(error)
    yield put(errorCustomerPost(error.response.data.error.message));
  }
}

function* DeleteCustomer(action: any): SagaIterator {
  try {
    yield call(() => Paths.deleteCustomerItem(action.payload));

    yield put(successDeleteCustomerItem());
  } catch (error: any) {
    yield put(errorDeleteCustomerItem(error.message));
  }
}


function* FetchTaxList(action:any): SagaIterator {
  try {
    const response = yield call(() => Paths.getTaxList(action.payload));
    yield put(successTaxListFetch(response.data));
  } catch (error: any) {
    yield put(errorTaxListFetch(error.message));
  }
}


export default function* customerSaga() {
  yield takeLatest(CUSTOMER_TYPE.INITIATE_CUSTOMER_FETCH, FetchCustomer);
  yield takeLatest(
    CUSTOMER_TYPE.INITIATE_CUSTOMER_ITEM_FETCH,
    FetchCustomerItem
  );
  yield takeLatest(CUSTOMER_TYPE.INITIATE_TAX_LIST_FETCH, FetchTaxList);
  yield takeLatest(CUSTOMER_TYPE.INITIATE_CUSTOMER_ITEM_PUT, PutCustomerItem);
  yield takeLatest(CUSTOMER_TYPE.INITIATE_CUSTOMER_POST, PostCustomer);
  yield takeLatest(CUSTOMER_TYPE.INITIATE_DELETE_CUSTOMER_ITEM, DeleteCustomer);

}
