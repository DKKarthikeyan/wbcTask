import { MenuTypes } from "./actionTypes"

const initialMenuState = {
    isVerticalMenuCollapsed:false,
    verticalSubMenuName:"",
    verticalMenuRef:null
}


export const menuReducer=(state=initialMenuState,action:any)=>{
    switch (action.type){
        case MenuTypes.TOGGLE_VERTICAL_MENU:
            return{
                ...state,
                isVerticalMenuCollapsed: !state.isVerticalMenuCollapsed,
            }

         case MenuTypes.TOGGLE_VERTICAL_SUB_MENU:
            if(state.verticalSubMenuName ==action.payload){
                return{
                    ...state,
                       verticalSubMenuName:""
                }
            }
            return{
                ...state,
                verticalSubMenuName:action.payload

            }   

    

            default:
                return state;
    }
}