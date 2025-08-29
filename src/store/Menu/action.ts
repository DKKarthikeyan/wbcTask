import { MenuTypes } from "./actionTypes"

export const toggleVerticalMenu=()=>{
    return{
        type:MenuTypes.TOGGLE_VERTICAL_MENU
    }
}

export const toggleVerticalSubMenu=(subMenuName:string)=>{
    return{
        type:MenuTypes.TOGGLE_VERTICAL_SUB_MENU,
        payload:subMenuName
    }
}


