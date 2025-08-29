
import type { ContactDetail, ContactDetailsPayload, DealerResponse, payloadDealerDetails } from "../../Type/Dealers/dealerType";
import type { userQueryParamsType } from "../../Type/type";
import { DEALER_TYPE } from "./actionType";

export const initiateDealerFetch = (
  dealerQueryParams: userQueryParamsType
) => {
  return {
    type: DEALER_TYPE.INITIATE_DEALER_FETCH,
    payload: dealerQueryParams,
  };
};

export const successDealerFetch = (dealerResponse: DealerResponse) => {
  return {
    type: DEALER_TYPE.SUCCESS_DEALER_FETCH,
    payload: dealerResponse,
  };
};

export const errorDealerFetch = (error: any) => {
  return {
    type: DEALER_TYPE.ERROR_DEALER_FETCH,
    payload: error,
  };
};

export const initiateDealerItemFetch = (dealerId: string,person:string) => {
  return {
    type: DEALER_TYPE.INITIATE_DEALER_ITEM_FETCH,
    payload: {id:dealerId,person}
  };
};

export const successDealerItemFetch = (
  editDealerResponse: any
) => {
  return {
    type: DEALER_TYPE.SUCCESS_DEALER_ITEM_FETCH,
    payload: editDealerResponse,
  };
};

export const errorDealerItemFetch = (error: any) => {
  return {
    type: DEALER_TYPE.ERROR_DEALER_ITEM_FETCH,
    payload: error,
  };
};


export const initiatePutDealerItem = (dealerItem:payloadDealerDetails,dealerId:string) => {
  return {
    type: DEALER_TYPE.INITIATE_PUT_DEALER_ITEM,
    payload: {dealerItem,dealerId},
  };
};

export const successPutDealerItem = () => {
  return {
    type: DEALER_TYPE.SUCCESS_PUT_DEALER_ITEM,
  };
};
export const errorPutDealerItem = (error: any) => {
  return {
    type: DEALER_TYPE.ERROR_PUT_DEALER_ITEM,
    payload: error,
  };
};




export const initiateDeleteDealerItem = (contactId: number | string) => {
  return {
    type: DEALER_TYPE.INITIATE_DELETE_DEALER_ITEM,
    payload: contactId,
  };
};

export const successDeleteDealerItem = () => {
  return {
    type: DEALER_TYPE.SUCCESS_DELETE_DEALER_ITEM,
  };
};
export const errorDeleteDealerItem = (error: any) => {
  return {
    type: DEALER_TYPE.ERROR_DELETE_DEALER_ITEM,
    payload: error,
  };
};


export const initiateDeleteContactItem = (dealerId: number | string) => {
  return {
    type: DEALER_TYPE.INITIATE_DELETE_CONTACT_ITEM,
    payload: dealerId,
  };
};

export const successDeleteContactItem = () => {
  return {
    type: DEALER_TYPE.SUCCESS_DELETE_CONTACT_ITEM,
  };
};
export const errorDeleteContactItem = (error: any) => {
  return {
    type: DEALER_TYPE.ERROR_DELETE_CONTACT_ITEM,
    payload: error,
  };
};


export const initiateDropdownFetch = (person:string) => {
  return {
    type: DEALER_TYPE.INITIATE_DROPDOWN_FETCH,
    payload:person
  };
};

export const successDropdownFetch = (dropdownList: any) => {
  return {
    type: DEALER_TYPE.SUCCESS_DROPDOWN_FETCH,
    payload: dropdownList,
  };
};

export const errorDropdownFetch = (error: any) => {
  return {
    type: DEALER_TYPE.ERROR_DROPDOWN_FETCH,
    payload: error,
  };
};


export const initiateContactFetch = (
  userId: string,

) => {

  return {
    type: DEALER_TYPE.INITIATE_CONTACT_FETCH,
    payload: userId,
  };
};

export const successContactFetch = (contactDetails:ContactDetailsPayload) => {
  return {
    type: DEALER_TYPE.SUCCESS_CONTACT_FETCH,
    payload:contactDetails
  };
};

export const errorContactFetch = (error: any) => {
  return {
    type: DEALER_TYPE.ERROR_CONTACT_FETCH,
    payload: error,
  };
};




export const initiateDealerPost = (
  dealerDetails: payloadDealerDetails,
  uploadedFile: File | null,
  person:string,
) => {

  return {
    type: DEALER_TYPE.INITIATE_DEALER_POST,
    payload: { dealerDetails, uploadedFile,person },
  };
};

export const successDealerPost = (dealerResponse: any) => {
  return {
    type: DEALER_TYPE.SUCCESS_DEALER_POST,
    payload: dealerResponse,
  };
};

export const errorDealerPost = (error: any) => {
  return {
    type: DEALER_TYPE.ERROR_DEALER_POST,
    payload: error,
  };
};


export const initiateContactPost = (
  contactDetails: ContactDetailsPayload,

) => {
  return {
    type: DEALER_TYPE.INITIATE_CONTACT_POST,
    payload: contactDetails,
  };
};

export const successContactPost = () => {
  return {
    type: DEALER_TYPE.SUCCESS_CONTACT_POST,
  };
};

export const errorContactPost = (error: any) => {
  return {
    type: DEALER_TYPE.ERROR_CONTACT_POST,
    payload: error,
  };
};






export const setDealerShowDeleteConfirm = (showDeleteConfirm: boolean) => {
  return {
    type: DEALER_TYPE.SET_SHOW_DELETE_CONFIRM,
    payload: showDeleteConfirm,
  };
};

export const setDealerIdToDelete = (idToDelete: number | null) => {
  return {
    type: DEALER_TYPE.SET_ID_TO_DELETE,
    payload: idToDelete,
  };
};
export const setDealerIsBulkDelete = (isBulkDelete: boolean) => {
  return {
    type: DEALER_TYPE.SET_IS_BULK_DELETE,
    payload: isBulkDelete,
  };
};



export const setSelectedDealerStatus = (selectedDealerStatus: any) => {
  return {
    type: DEALER_TYPE.SET_SELECTED_STATUS,
    payload: selectedDealerStatus,
  };
};


export const setContactDetails = (customerDetails: any) => {
  return {
    type: DEALER_TYPE.SET_CONTACT_DETAILS,
    payload: customerDetails,
  };
};





export const setSelectedDealers = (selectedDealers: any) => {
  return {
    type: DEALER_TYPE.SET_SELECTED_DEALERS,
    payload: selectedDealers,
  };
};


export const setDealerToastMessage=(toastMessage:{msg:string,type?:string})=>{
  return{
    type:DEALER_TYPE.SET_TOAST_MESSAGE,
    payload:toastMessage,
  }
};



export const clearDealerError = () => {
  return {
    type: DEALER_TYPE.CLEAR_DEALER_ERROR,
  };
};