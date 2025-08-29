import { FilterMatchMode } from "primereact/api";
import { USER_TYPE } from "./actionType";
import type { DataTableFilterMeta } from "primereact/datatable";

const initialUserValue: {
  filter: DataTableFilterMeta;
  userSubMenu: "personalInfo" | "contactInfo" | "documentUpload" | "t&c";
  selectedStatus: { name: string; code: string };
  toastMessage: { msg: string; type?: string };
  showDeleteConfirm: boolean;
  idToDelete: number | null;
  idToRestore: number | null;
  filteredStates: string[];
} = {
  filter: {
    name: { value: null, matchMode: FilterMatchMode.CONTAINS },
    email: { value: null, matchMode: FilterMatchMode.CONTAINS },
    phoneNumber: { value: null, matchMode: FilterMatchMode.CONTAINS },
  },
  userSubMenu: "personalInfo",
  selectedStatus: { name: "Active", code: "isDeleted=false" },
  toastMessage: { msg: "", type: "" },
  filteredStates: [],
  showDeleteConfirm: false,
  idToDelete: null,
    idToRestore: null,
};

export const userReducer = (state = initialUserValue, action: any) => {
  switch (action.type) {
    case USER_TYPE.SET_USER_FILTER:
      return {
        ...state,
        filter: action.payload,
      };

    case USER_TYPE.SET_USER_SUB_MENU:
      return {
        ...state,
        userSubMenu: action.payload,
      };

    case USER_TYPE.SET_SELECTED_USER_STATUS:
      return {
        ...state,
        selectedStatus: action.payload,
      };

    case USER_TYPE.SET_FILTERED_STATES:
      return {
        ...state,
        filteredStates: action.payload,
      };

    case USER_TYPE.SET_TOAST_MESSAGE:
      return {
        ...state,
        toastMessage: action.payload,
      };

    case USER_TYPE.SET_SHOW_DELETE_CONFIRM:
      return {
        ...state,
        showDeleteConfirm: action.payload,
      };

    case USER_TYPE.SET_ID_TO_DELETE:
      return {
        ...state,
        idToDelete: action.payload,
      };

       case USER_TYPE.SET_ID_TO_RESTORE:
      return {
        ...state,
        idToRestore: action.payload,
      };

    default:
      return state;
  }
};
