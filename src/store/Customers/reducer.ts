import { FilterMatchMode } from "primereact/api";
import type {
  CustomerItem,
  CustomerResponse,
  fetchedCustomerEditDetails,
} from "../../Type/Customers/customerType";
import { CUSTOMER_TYPE } from "./actionType";
import type { filterParameter } from "../../Type/type";

const initialCustomerState: {
  isLoading: boolean;
  taxList: [];
  customerResponse: CustomerResponse;
  customerItem: CustomerItem;
  errorMsg: string[];
  selectedCustomers: any[];
  currentPage: number;
  rowsPerPage: number;
  filters: filterParameter;
  sortField: string;
  sortOrder: "asc" | "desc";
  selectedStatus: object;

  fetchedCustomerEditDetails: fetchedCustomerEditDetails;

  showDeleteConfirm: boolean;
  idToDelete: number | null;
  isBulkDelete: boolean;
 
  toastMessage:{msg:"",type?:""};
} = {
  isLoading: false,
  taxList: [],

  customerResponse: { totalCount: 0, items: [] },
  customerItem: {
    taxTypeId: 0,
    alternateNumber: "",
    feedbackRequired: false,
    user: {
      tenantId: null,
      userName: "",
      name: "",
      surname: "",
      email: "",
      emailConfirmed: false,
      phoneNumber: "",
      phoneNumberConfirmed: false,
      isActive: false,
      lockoutEnabled: false,
      accessFailedCount: 0,
      lockoutEnd: null,
      concurrencyStamp: "",
      entityVersion: 0,
      lastPasswordChangeTime: "",
      isDeleted: false,
      deleterId: null,
      deletionTime: null,
      lastModificationTime: "",
      lastModifierId: "",
      creationTime: "",
      creatorId: "",
      id: "",
      extraProperties: {
        AlternateNumber: "",
        IsSuperAdmin: false,
        Region: "",
        Pincode: "",
        SendWhatsapp: false,
        CustomerId: 0,
        IsVerfied: false,
        SendEmail: false,
        IsPrimary: false,
        GstNumber: "",
        PANCardNo: "",
        SendSms: false,
        City: "",
        IsAdmin: false,
        Address: "",
        HomeAddress: "",
        UserType: "",
      },
    },
    isDeleted: false,
    deleterId: null,
    deletionTime: null,
    lastModificationTime: null,
    lastModifierId: null,
    creationTime: "",
    creatorId: "",
    id: 0,
  },
  fetchedCustomerEditDetails: {
    name: "",
    userName: "",
    email: "",
    phoneNumber: "",
    gstNumber: "",
    taxTypeId: 0,
    alternateNumber: "",
    sendSms: false,
    sendEmail: false,
    sendWhatsapp: false,
    isActive: false,
    isVerfied: false,
    lockoutEnabled: false,
    feedbackRequired: false,
    address: "",
    dateOfBirth: "",
    weddingDate: "",
  },

  errorMsg: [],
  selectedCustomers: [],
  currentPage: 0,
  rowsPerPage: 10,
  sortField: "CreationTime",
  sortOrder: "desc",
  filters: {
    name: { value: null, matchMode: FilterMatchMode.CONTAINS },
    email: { value: null, matchMode: FilterMatchMode.CONTAINS },
    phoneNumber: { value: null, matchMode: FilterMatchMode.CONTAINS },
  },
  selectedStatus: { name: "Active", code: "&IsDeleted=false" },

  showDeleteConfirm: false,
  idToDelete: null,
  isBulkDelete: false,

  toastMessage:{msg:"",type:""},
};

export const customerReducer = (state = initialCustomerState, action: any) => {
  switch (action.type) {
    case CUSTOMER_TYPE.INITIATE_CUSTOMER_FETCH:
      return {
        ...state,
        isLoading: true,
      };

    case CUSTOMER_TYPE.SUCCESS_CUSTOMER_FETCH:
      return {
        ...state,
        isLoading: false,
        customerResponse: action.payload,
      };

    case CUSTOMER_TYPE.ERROR_CUSTOMER_FETCH:
      return {
        ...state,
        isLoading: false,
        errorMsg: [...state.errorMsg, action.payload],
      };

    case CUSTOMER_TYPE.SET_SELECTED_CUSTOMERS:
      return {
        ...state,
        selectedCustomers: action.payload,
      };

    case CUSTOMER_TYPE.SET_CURRENT_PAGE:
      return {
        ...state,
        currentPage: action.payload,
      };

    case CUSTOMER_TYPE.SET_ROWS_PER_PAGE:
      return {
        ...state,
        rowsPerPage: action.payload,
      };

    case CUSTOMER_TYPE.SET_FILTERS:
      return {
        ...state,
        filters: action.payload,
      };

    case CUSTOMER_TYPE.SET_SORT_FIELD:
      return {
        ...state,
        sortField: action.payload,
      };

    case CUSTOMER_TYPE.SET_SORT_ORDER:
      return {
        ...state,
        sortOrder: action.payload,
      };

    case CUSTOMER_TYPE.SET_SELECTED_STATUS:
      return {
        ...state,
        selectedStatus: action.payload,
      };

    case CUSTOMER_TYPE.INITIATE_CUSTOMER_POST:
      return {
        ...state,
        isLoading: true,
      };

    case CUSTOMER_TYPE.SUCCESS_CUSTOMER_POST:
      return {
        ...state,
        isLoading: false,
        customerItem: action.payload,
      };

    case CUSTOMER_TYPE.ERROR_CUSTOMER_POST:
      return {
        ...state,
        isLoading: false,
        errorMsg: [...state.errorMsg, action.payload],
      };

    case CUSTOMER_TYPE.INITIATE_CUSTOMER_ITEM_FETCH:
      return {
        ...state,
        isLoading: true,
      };

    case CUSTOMER_TYPE.SUCCESS_CUSTOMER_ITEM_FETCH:
      return {
        ...state,
        isLoading: false,
        customerItem: action.payload,
      };

    case CUSTOMER_TYPE.ERROR_CUSTOMER_ITEM_FETCH:
      return {
        ...state,
        isLoading: false,
        errorMsg: [...state.errorMsg, action.payload],
      };

    case CUSTOMER_TYPE.SET_UPLOADED_FILE:
      return {
        ...state,
        uploadedFile: action.payload,
      };

    case CUSTOMER_TYPE.SET_FETCHED_CUSTOMER_EDIT_DETAILS:
      return {
        ...state,
        fetchedCustomerEditDetails: action.payload,
      };

    case CUSTOMER_TYPE.INITIATE_DELETE_CUSTOMER_ITEM:
      return {
        ...state,
        isLoading: true,
      };

    case CUSTOMER_TYPE.SUCCESS_DELETE_CUSTOMER_ITEM:
      return {
        ...state,
        isLoading: false,
      };

    case CUSTOMER_TYPE.ERROR_DELETE_CUSTOMER_ITEM:
      return {
        ...state,
        isLoading: false,
        errorMsg: [...state.errorMsg, action.payload],
      };

    case CUSTOMER_TYPE.SET_SHOW_DELETE_CONFIRM:
      return {
        ...state,
        showDeleteConfirm: action.payload,
      };

    case CUSTOMER_TYPE.SET_ID_TO_DELETE:
      return {
        ...state,
        idToDelete: action.payload,
      };

    case CUSTOMER_TYPE.SET_IS_BULK_DELETE:
      return {
        ...state,
        isBulkDelete: action.payload,
      };

 

    case CUSTOMER_TYPE.INITIATE_TAX_LIST_FETCH:
      return {
        ...state,
        isLoading: true,
      };

    case CUSTOMER_TYPE.SUCCESS_TAX_LIST_FETCH:
      let formattedTaxList = action.payload.taxList.map(
        (item: any) => item.taxName
      );
      return {
        ...state,
        isLoading: false,
        taxList: formattedTaxList,
      };

    case CUSTOMER_TYPE.ERROR_TAX_LIST_FETCH:
      return {
        ...state,
        isLoading: false,
        errorMsg: [...state.errorMsg, action.payload],
      };

      case CUSTOMER_TYPE.SET_TOAST_MESSAGE:
        return{
          ...state,
          toastMessage:action.payload
        }



    case CUSTOMER_TYPE.CLEAR_CUSTOMER_ERROR:
      return { ...state,isLoading:false, errorMsg: [] };



    default:
      return state;
  }
};
