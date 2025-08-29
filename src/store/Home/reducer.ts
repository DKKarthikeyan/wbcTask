import { HOMETYPE } from "./actionTypes"

const initialHomeState={
    selectedPosts:[],
    errorMsg:[],
}


export const homeReducer=(state=initialHomeState,action:any)=>{
    switch(action.type){
        case HOMETYPE.SET_SELECTED_POSTS:
            return{
                ...state,
                selectedPosts:action.payload
            }
            


        default:
            return state
    }


}