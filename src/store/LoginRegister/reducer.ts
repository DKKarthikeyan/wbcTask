import { REGISTERLOGINTYPE } from "./actionTypes";

const initialRegisterLoginUserState = {
  loading: false,
  users: [],
  user: null,
  error: null,
};

export const registerLoginReducer = (
  state = initialRegisterLoginUserState,
  action: any
) => {
  switch (action.type) {
    case REGISTERLOGINTYPE.INITIATE_FETCH_USERS:
      return {
        ...state,
        loading: true,
      };

    case REGISTERLOGINTYPE.SUCCESS_FETCH_USERS:
      return {
        ...state,
        loading: false,
        users: action.payload,
      };

    case REGISTERLOGINTYPE.ERROR_FETCH_USERS:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case REGISTERLOGINTYPE.SWITCH_LOADING:
      return {
        ...state,
        loading: state.loading!,
      };

    case REGISTERLOGINTYPE.INITIATE_POST_USER:
      return {
        ...state,
        loading: true,
      };

    case REGISTERLOGINTYPE.SUCCESS_POST_USER:
      return {
        ...state,
        loading: false,
        users: action.payload,
      };

    case REGISTERLOGINTYPE.ERROR_POST_USER:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case REGISTERLOGINTYPE.INITIATE_FETCH_LOGGEDIN_USER:
      return { ...state, loading: true };

    case REGISTERLOGINTYPE.SUCCESS_FETCH_LOGGEDIN_USER:
      return { ...state, loading: false, user: action.payload };

    case REGISTERLOGINTYPE.ERROR_FETCH_LOGGEDIN_USER:
      return { ...state, loading: false, error: action.payload };

    case REGISTERLOGINTYPE.INITIATE_PATCH_USER_TOKEN:
      return {
        ...state,
        loading: true,
      };

    case REGISTERLOGINTYPE.SUCCESS_PATCH_USER_TOKEN:
      return {
        ...state,
        loading: false,
        user: action.payload,
      };

    case REGISTERLOGINTYPE.ERROR_PATCH_USER_TOKEN:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case REGISTERLOGINTYPE.INITIATE_PATCH_USER_PASSWORD:
      return { ...state, loading: true };

    case REGISTERLOGINTYPE.SUCCESS_PATCH_USER_PASSWORD:
      return { ...state, loading: false, user: action.payload };

    case REGISTERLOGINTYPE.ERROR_PATCH_USER_PASSWORD:
      return { ...state, loading: false, error: action.payload };

    case REGISTERLOGINTYPE.CLEAR_ERROR:
      return { ...state, error: null };

    default:
      return state;
  }
};
