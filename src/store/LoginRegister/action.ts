import type {
  patchResetPasswordPayLoad,
  patchUserPayLoad,
} from "../../Type/Login/PatchUser";
import type { user } from "../../Type/Register/user";
import { REGISTERLOGINTYPE } from "./actionTypes";

export const initiatePostUser = (user: user) => {
  return {
    type: REGISTERLOGINTYPE.INITIATE_POST_USER,
    payload: user,
  };
};

export const successPostUser = (user: user) => {
  return {
    type: REGISTERLOGINTYPE.SUCCESS_POST_USER,
    payload: user,
  };
};

export const errorPostUser = (error: any) => {
  return {
    type: REGISTERLOGINTYPE.ERROR_POST_USER,
    payload: error,
  };
};

export const initiateFetchUser = () => {
  return {
    type: REGISTERLOGINTYPE.INITIATE_FETCH_USERS,
  };
};

export const successFetchUser = (users: user[]) => {
  return {
    type: REGISTERLOGINTYPE.SUCCESS_FETCH_USERS,
    payload: users,
  };
};

export const errorFetchUser = (error: any) => {
  return {
    type: REGISTERLOGINTYPE.ERROR_FETCH_USERS,
    payload: error,
  };
};

export const initiateFetchLoggedInUser = (loginId: string | null) => ({
  type: REGISTERLOGINTYPE.INITIATE_FETCH_LOGGEDIN_USER,
  payload: loginId,
});

export const successFetchLoggedInUser = (user: user) => ({
  type: REGISTERLOGINTYPE.SUCCESS_FETCH_LOGGEDIN_USER,
  payload: user,
});

export const errorFetchLoggedInUser = (error: string) => ({
  type: REGISTERLOGINTYPE.ERROR_FETCH_LOGGEDIN_USER,
  payload: error,
});

export const switchLoading = () => {
  return {
    type: REGISTERLOGINTYPE.SWITCH_LOADING,
  };
};

export const clearError = () => {
  return {
    type: REGISTERLOGINTYPE.CLEAR_ERROR,
  };
};

export const initiatePatchToken = (token: patchUserPayLoad) => {
 
  return {
    type: REGISTERLOGINTYPE.INITIATE_PATCH_USER_TOKEN,
    payload: token,
  };
};

export const successPatchToken = (users: user[]) => {
  return {
    type: REGISTERLOGINTYPE.SUCCESS_PATCH_USER_TOKEN,
    payload: users,
  };
};

export const errorPatchToken = (error: any) => {
  return {
    type: REGISTERLOGINTYPE.ERROR_PATCH_USER_TOKEN,
    payload: error,
  };
};

export const initiatePatchUserPassword = (
  password: patchResetPasswordPayLoad
) => {
  return {
    type: REGISTERLOGINTYPE.INITIATE_PATCH_USER_PASSWORD,
    payload: password,
  };
};

export const successPatchUserPassword = (password: string) => {
  return {
    type: REGISTERLOGINTYPE.SUCCESS_PATCH_USER_PASSWORD,
    payload: password,
  };
};

export const errorPatchUserPassword = (error: any) => {
  return {
    type: REGISTERLOGINTYPE.ERROR_PATCH_USER_PASSWORD,
    payload: error,
  };
};
