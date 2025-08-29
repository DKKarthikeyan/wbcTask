import type { fileUploadType } from "../../Type/Customers/customerType";
import { COMMON_TYPE } from "./actionType";

export const initiateFileUpload = (file: fileUploadType) => {
  return {
    type: COMMON_TYPE.INITIATE_FILE_UPLOAD,
    payload: file
  };
};

export const successFileUpload = () => {
  return {
    type: COMMON_TYPE.SUCCESS_FILE_UPLOAD,
  };
};
export const errorFileUpload = (error: any) => {
  return {
    type: COMMON_TYPE.ERROR_FILE_UPLOAD,
    payload: error,
  };
};

export const initiateFileFetch = (id: string,person:string) => {
  return {
    type: COMMON_TYPE.INITIATE_FILE_FETCH,
    payload: {id,person},
  };
};

export const successFileFetch = (fileURL: string) => {
  return {
    type: COMMON_TYPE.SUCCESS_FILE_FETCH,
    payload: fileURL,
  };
};
export const errorFileFetch = (error: any) => {
  return {
    type: COMMON_TYPE.ERROR_FILE_FETCH,
    payload: error,
  };
};

export const initiateFileDelete = (id: number | string,person:string) => {
  return {
    type: COMMON_TYPE.INITIATE_FILE_DELETE,
    payload: {id,person},
  };
};

export const successFileDelete = () => {
  return {
    type: COMMON_TYPE.SUCCESS_FILE_DELETE,
  };
};
export const errorFileDelete = (error: any) => {
  return {
    type: COMMON_TYPE.ERROR_FILE_DELETE,
    payload: error,
  };
};



export const setMapAddress = (mapAddress: string) => {
  return {
    type: COMMON_TYPE.SET_MAP_ADDRESS,
    payload: mapAddress,
  };
};



export const setFileURL = (fileURL: string | null) => {
  return {
    type: COMMON_TYPE.SET_FILE_URL,
    payload: fileURL,
  };
};