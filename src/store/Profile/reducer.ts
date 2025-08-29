import type { getUserType } from "../../Type/Profile/getUser"
import { ProfileType } from "./actionTypes"

const initialProfileState={
    loading:false,
    user:null,
    errorMsg:null
}

const profileReducer=(state = initialProfileState,action:any)=>{
    switch(action.type){

        case ProfileType.INITIATE_GET_USER:
                return{
                    ...state,
                    loading:true

                }

          case ProfileType.SUCCESS_GET_USER:
                return{
                    ...state,
                    loading:false
                

                }
        

    }
}