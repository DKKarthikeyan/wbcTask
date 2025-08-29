import type { user } from "../../Type/Register/user";
import { ProfileType } from "./actionTypes";


export const initiateFetchUser=()=>{
    return{
        type:ProfileType.INITIATE_GET_USER,
    }
}

export const successFetchUser=(user:user)=>{
    return{
        type:ProfileType.SUCCESS_GET_USER,
        payload:user
    }
}

export const errorFetchUser=(error:any)=>{
    return{
        type:ProfileType.ERROR_GET_USER,
        payload:error
    }
}