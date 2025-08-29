import type { DataTableFilterMeta } from "primereact/datatable";
import { USER_TYPE } from "./actionType";

export const setUserFilter=(filter:DataTableFilterMeta)=>{
    return{
        type:USER_TYPE.SET_USER_FILTER,
        payload:filter
    }

}

export const setUserSubMenu=(userSubMenu:string)=>{
    return{
        type:USER_TYPE.SET_USER_SUB_MENU,
        payload:userSubMenu
    }
} 

export const setSelectedUserStatus=(selectedStatus:any)=>{
    return{
        type:USER_TYPE.SET_SELECTED_USER_STATUS,
        payload:selectedStatus
    }
} 
export const setFilteredStates=(filteredStates:any)=>{
    return{
        type:USER_TYPE.SET_FILTERED_STATES,
        payload:filteredStates
    }
} 

export const setUserToastMessage=(toastMessage:{msg:string,type?:string})=>{
  return{
    type:USER_TYPE.SET_TOAST_MESSAGE,
    payload:toastMessage,
  }
};

export const setShowUserDeleteConfirm = (showDeleteConfirm: boolean) => {
  return {
    type: USER_TYPE.SET_SHOW_DELETE_CONFIRM,
    payload: showDeleteConfirm,
  };
};

export const setUserIdToDelete = (idToDelete: number | null) => {
  return {
    type: USER_TYPE.SET_ID_TO_DELETE,
    payload: idToDelete,
  };
};



export const setUserIdToRestore= (idToRestore: number | null) => {
  return {
    type: USER_TYPE.SET_ID_TO_RESTORE,
    payload: idToRestore,
  };
};