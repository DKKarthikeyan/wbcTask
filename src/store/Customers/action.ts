import type { DataTableFilterMeta } from "primereact/datatable";
import type {
  CustomerItem,
  CustomerResponse,
  payLoadCustomerDetails,
  fetchedCustomerEditDetails,
} from "../../Type/Customers/customerType";
import type {  filterParameter, userQueryParamsType } from "../../Type/type";
import { CUSTOMER_TYPE } from "./actionType";

export const initiateCustomerFetch = (
  customerqueryParams: userQueryParamsType
) => {
  return {
    type: CUSTOMER_TYPE.INITIATE_CUSTOMER_FETCH,
    payload: customerqueryParams,
  };
};

export const successCustomerFetch = (customerResponse: CustomerResponse) => {
  return {
    type: CUSTOMER_TYPE.SUCCESS_CUSTOMER_FETCH,
    payload: customerResponse,
  };
};

export const errorCustomerFetch = (error: any) => {
  return {
    type: CUSTOMER_TYPE.ERROR_CUSTOMER_FETCH,
    payload: error,
  };
};

export const setSelectedCustomers = (selectedCustomers: any) => {
  return {
    type: CUSTOMER_TYPE.SET_SELECTED_CUSTOMERS,
    payload: selectedCustomers,
  };
};

export const setCurrentPage = (currentPage: number) => {
  return {
    type: CUSTOMER_TYPE.SET_CURRENT_PAGE,
    payload: currentPage,
  };
};

export const setRowsPerPage = (rowsPerPage: number) => {
  return {
    type: CUSTOMER_TYPE.SET_ROWS_PER_PAGE,
    payload: rowsPerPage,
  };
};

export const setFilters = (filters: DataTableFilterMeta) => {
  return {
    type: CUSTOMER_TYPE.SET_FILTERS,
    payload: filters,
  };
};

export const setSortField = (sortField: string) => {
  return {
    type: CUSTOMER_TYPE.SET_SORT_FIELD,
    payload: sortField,
  };
};

export const setSortOrder = (sortOrder: "asc" | "desc") => {
  return {
    type: CUSTOMER_TYPE.SET_SORT_ORDER,
    payload: sortOrder,
  };
};

export const setSelectedStatus = (selectedStatus: any) => {
  return {
    type: CUSTOMER_TYPE.SET_SELECTED_STATUS,
    payload: selectedStatus,
  };
};

export const initiateCustomerPost = (
  customerDetails: payLoadCustomerDetails,
  uploadedFile: File | null,
  person:string
) => {
  return {
    type: CUSTOMER_TYPE.INITIATE_CUSTOMER_POST,
    payload: { customerDetails, uploadedFile ,person},
  };
};

export const successCustomerPost = (customerResponse: any) => {
  return {
    type: CUSTOMER_TYPE.SUCCESS_CUSTOMER_POST,
    payload: customerResponse,
  };
};

export const errorCustomerPost = (error: any) => {
  return {
    type: CUSTOMER_TYPE.ERROR_CUSTOMER_POST,
    payload: error,
  };
};

export const initiateTaxListFetch = (person:string) => {
  return {
    type: CUSTOMER_TYPE.INITIATE_TAX_LIST_FETCH,
    payload:person
  };
};

export const successTaxListFetch = (taxList: any) => {
  return {
    type: CUSTOMER_TYPE.SUCCESS_TAX_LIST_FETCH,
    payload: taxList,
  };
};

export const errorTaxListFetch = (error: any) => {
  return {
    type: CUSTOMER_TYPE.ERROR_TAX_LIST_FETCH,
    payload: error,
  };
};

export const clearCustomerError = () => {
  return {
    type: CUSTOMER_TYPE.CLEAR_CUSTOMER_ERROR,
  };
};



export const initiateCustomerItemFetch = (customerId: string,person:string) => {
  return {
    type: CUSTOMER_TYPE.INITIATE_CUSTOMER_ITEM_FETCH,
    payload: {id:customerId,person}
  };
};

export const successCustomerItemFetch = (
  editCustomerResponse: CustomerItem
) => {
  return {
    type: CUSTOMER_TYPE.SUCCESS_CUSTOMER_ITEM_FETCH,
    payload: editCustomerResponse,
  };
};

export const errorCustomerItemFetch = (error: any) => {
  return {
    type: CUSTOMER_TYPE.ERROR_CUSTOMER_ITEM_FETCH,
    payload: error,
  };
};

export const initiateCustomerItemPut = (
  editedCustomerDetails: payLoadCustomerDetails,
  customerId: string
) => {
  return {
    type: CUSTOMER_TYPE.INITIATE_CUSTOMER_ITEM_PUT,
    payload: { editedCustomerDetails, customerId },
  };
};

export const successCustomerItemPut = (
  responseEditedCustomerDetails: CustomerItem
) => {
  return {
    type: CUSTOMER_TYPE.SUCCESS_CUSTOMER_ITEM_PUT,
    payload: responseEditedCustomerDetails,
  };
};

export const errorCustomerItemPut = (error: any) => {
  return {
    type: CUSTOMER_TYPE.ERROR_CUSTOMER_ITEM_PUT,
    payload: error,
  };
};

export const setFetchedCustomerEditDetails = (
  fetchedCustomerEditDetails: fetchedCustomerEditDetails
) => {
  return {
    type: CUSTOMER_TYPE.SET_FETCHED_CUSTOMER_EDIT_DETAILS,
    payload: fetchedCustomerEditDetails,
  };
};

export const setUploadedFile = (uploadedFile: File | null) => {
  return {
    type: CUSTOMER_TYPE.SET_UPLOADED_FILE,
    payload: uploadedFile,
  };
};

export const initiateDeleteCustomerItem = (customerId: number | string) => {
  return {
    type: CUSTOMER_TYPE.INITIATE_DELETE_CUSTOMER_ITEM,
    payload: customerId,
  };
};

export const successDeleteCustomerItem = () => {
  return {
    type: CUSTOMER_TYPE.SUCCESS_DELETE_CUSTOMER_ITEM,
  };
};
export const errorDeleteCustomerItem = (error: any) => {
  return {
    type: CUSTOMER_TYPE.ERROR_DELETE_CUSTOMER_ITEM,
    payload: error,
  };
};

export const setShowDeleteConfirm = (showDeleteConfirm: boolean) => {
  return {
    type: CUSTOMER_TYPE.SET_SHOW_DELETE_CONFIRM,
    payload: showDeleteConfirm,
  };
};

export const setIdToDelete = (idToDelete: number | null) => {
  return {
    type: CUSTOMER_TYPE.SET_ID_TO_DELETE,
    payload: idToDelete,
  };
};
export const setIsBulkDelete = (isBulkDelete: boolean) => {
  return {
    type: CUSTOMER_TYPE.SET_IS_BULK_DELETE,
    payload: isBulkDelete,
  };
};



export const setToastMessage=(toastMessage:{msg:string,type?:string})=>{
  return{
    type:CUSTOMER_TYPE.SET_TOAST_MESSAGE,
    payload:toastMessage,
  }
};
