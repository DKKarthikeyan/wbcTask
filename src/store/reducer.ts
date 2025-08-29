import { combineReducers } from "redux";
import { registerLoginReducer } from "./LoginRegister/reducer";
import { menuReducer } from "./Menu/reducer";
import { homeReducer } from "./Home/reducer";
import { customerReducer } from "./Customers/reducer";
import { dealerReducer } from "./Dealers/reducer";
import {commonReducer} from "./Common/reducer"
import { userReducer } from "./Users/reducer";


const rootReducer=combineReducers({
    registerLoginUserDetails: registerLoginReducer,
    menuReducer:menuReducer,
    homeReducer:homeReducer,
    customerReducer:customerReducer,
    dealerReducer:dealerReducer,
    commonReducer:commonReducer,
    userReducer:userReducer,
})

export default rootReducer;