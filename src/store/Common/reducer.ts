import { COMMON_TYPE } from "./actionType";

const initialCommonState: {
  uploadedFile: File | null;
  fileURL: string;
  mapAddress: string;
} = {
  uploadedFile: null,
  fileURL: "",
  mapAddress: "",
};

export const commonReducer = (state = initialCommonState, action: any) => {
  switch (action.type) {
    case COMMON_TYPE.INITIATE_FILE_UPLOAD:
      return {
        ...state,
        isLoading: true,
      };

    case COMMON_TYPE.SUCCESS_FILE_UPLOAD:
      return {
        ...state,
        isLoading: false,
      };

    case COMMON_TYPE.ERROR_FILE_UPLOAD:
      return {
        ...state,
        isLoading: false,
        errorMsg: action.payload,
      };

    case COMMON_TYPE.INITIATE_FILE_FETCH:
      return {
        ...state,
        isLoading: true,
      };

    case COMMON_TYPE.SUCCESS_FILE_FETCH:
      return {
        ...state,
        isLoading: false,
        fileURL: action.payload,
      };

    case COMMON_TYPE.ERROR_FILE_FETCH:
      return {
        ...state,
        isLoading: false,
        errorMsg: action.payload,
      };

    case COMMON_TYPE.INITIATE_FILE_DELETE:
      return {
        ...state,
        isLoading: true,
      };

    case COMMON_TYPE.SUCCESS_FILE_DELETE:
      return {
        ...state,
        isLoading: false,
      };

    case COMMON_TYPE.ERROR_FILE_DELETE:
      return {
        ...state,
        isLoading: false,
        errorMsg: action.payload,
      };

    case COMMON_TYPE.SET_MAP_ADDRESS:
      return { 
        ...state,
         mapAddress: action.payload,
         };

    case COMMON_TYPE.SET_FILE_URL:
      return {
        ...state,
        fileURL: action.payload,
      };

    default:
      return state;
  }
};
