import { call, put, takeLatest} from "redux-saga/effects";
import { DEALER_TYPE } from "./actionType";
import {
  errorContactPost,
  errorDealerFetch,
  errorDealerItemFetch,
  errorDealerPost,
  errorDeleteContactItem,
  errorDeleteDealerItem,
  errorDropdownFetch,
  errorPutDealerItem,
  initiateContactFetch,
  setDealerToastMessage,
  successContactFetch,
  successContactPost,
  successDealerFetch,
  successDealerItemFetch,
  successDealerPost,
  successDeleteContactItem,
  successDeleteDealerItem,
  successDropdownFetch,
  successPutDealerItem,
} from "./action";
import { Paths } from "../../Api/api";
import type { SagaIterator } from "redux-saga";
import { showToast } from "../../helper/HelperFunction/helperFunction";
import { initiateFileUpload, setMapAddress, setToastMessage } from "../action";

function* FetchDealer(action: any): SagaIterator {
  try {
    const response = yield call(() => Paths.getDealerDetails(action.payload));

    yield put(successDealerFetch(response.data));
  } catch (error: any) {
    yield put(errorDealerFetch(error.message));
  }
}

function* FetchDealerItem(action: any): SagaIterator {
  try {
    const response = yield call(() =>
      Paths.getPersonItemDetails(action.payload)
    );
    yield put(successDealerItemFetch(response.data));
    yield put(initiateContactFetch(response.data.user.id));
    yield put(setMapAddress(response.data.user.extraProperties.Address));
    
  } catch (error: any) {
    yield put(errorDealerItemFetch(error.response.data.error.message));
  }
}

function* FetchContact(action: any): SagaIterator {
  try {
    const response = yield call(() => Paths.getContactDetails(action.payload));
    yield put(successContactFetch(response.data));
  } catch (error: any) {
    yield put(errorContactPost(error.response.data.error.message));
  }
}

function* PostDealer(action: any): SagaIterator {
  try {
    const {
      uploadedFile,
      dealerDetails: personDetails,
      person,
    } = action.payload;

    const response = yield call(() =>
      Paths.postPersonDetails({ personDetails, person })
    );

    yield put(successDealerPost(response.data));
    yield put(
      setDealerToastMessage({
        msg: "Dealer Created Successfully",
        type: "successRedirect",
      })
    );

    if (uploadedFile) {
      yield put(
        initiateFileUpload({
          file: uploadedFile,
          personId: response.data.id,
          fileType: "Profile",
          person: "customer",
        })
      );
    }
  } catch (error: any) {
    yield put(errorDealerPost(error.response.data.error.message));
  }
}

function* PostContact(action: any): SagaIterator {
  try {
    yield call(() => Paths.postContactDetails(action.payload));
    yield put(successContactPost());
  } catch (error: any) {
    yield put(errorContactPost(error.response.data.error.message));
  }
}

function* FetchDropdown(action: any): SagaIterator {
  try {
    const response = yield call(() => Paths.getTaxList(action.payload));
    yield put(successDropdownFetch(response.data));
  } catch (error: any) {
    yield put(errorDropdownFetch(error.message));
  }
}

function* PutDealer(action: any): SagaIterator {
  try {
    yield call(() => Paths.putDealerItem(action.payload));

    yield put(successPutDealerItem());
    yield put(
      setDealerToastMessage({
        msg: "Dealer Updated Successfully",
        type: "successRedirect",
      })
    );
  } catch (error: any) {
    yield put(errorPutDealerItem(error.message));
  }
}

function* DeleteDealer(action: any): SagaIterator {
  try {
    yield call(() => Paths.deleteDealerItem(action.payload));

    yield put(successDeleteDealerItem());
   showToast("Dealer Deleted Successfully","success");
     
    
  } catch (error: any) {
    yield put(errorDeleteDealerItem(error.response.data.error.message));
  }
}

function* DeleteContactItem(action: any): SagaIterator {
  try {
    yield call(() => Paths.deleteContactItem(action.payload));
    yield put(successDeleteContactItem());
    yield put(
      setToastMessage({
        msg: "Contact Deleted Successfully",
        type: "successDeleteContact",
      })
    );
  } catch (error: any) {
    yield put(errorDeleteContactItem(error.message));
  }
}

export default function* reduxSaga() {
  yield takeLatest(DEALER_TYPE.INITIATE_DEALER_FETCH, FetchDealer);
  yield takeLatest(DEALER_TYPE.INITIATE_DROPDOWN_FETCH, FetchDropdown);
  yield takeLatest(DEALER_TYPE.INITIATE_DEALER_ITEM_FETCH, FetchDealerItem);
  yield takeLatest(DEALER_TYPE.INITIATE_CONTACT_FETCH, FetchContact);
  yield takeLatest(DEALER_TYPE.INITIATE_PUT_DEALER_ITEM, PutDealer);
  yield takeLatest(DEALER_TYPE.INITIATE_DELETE_DEALER_ITEM, DeleteDealer);
  yield takeLatest(DEALER_TYPE.INITIATE_DELETE_CONTACT_ITEM, DeleteContactItem);
  yield takeLatest(DEALER_TYPE.INITIATE_DEALER_POST, PostDealer);
  yield takeLatest(DEALER_TYPE.INITIATE_CONTACT_POST, PostContact);
}
