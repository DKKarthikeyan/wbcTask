
import { HOMETYPE } from "./actionTypes";

export const setSelectedPosts=(selectedPosts:any)=>{
    return{
        type:HOMETYPE.SET_SELECTED_POSTS,
        payload:selectedPosts
    }

}