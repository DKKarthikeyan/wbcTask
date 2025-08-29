import { all, fork } from "redux-saga/effects";
import registerLoginSaga from "./LoginRegister/saga";
import customerSaga from "./Customers/saga";
import dealerSaga from "./Dealers/saga";
import commonSaga from "./Common/saga";

export default function* rootSaga() {
  yield all([fork(registerLoginSaga), fork(customerSaga), fork(dealerSaga),fork(commonSaga)]);
}
