import {createSlice} from "@reduxjs/toolkit";
const initialState = {
    menuOpened:false,
    searchBarOpened:false,
    productPopup:false,
}

const userSlice = createSlice({
    name:"uiSlice",
    initialState,
    reducers:{
        toggleMenu:(state,action)=>{            
            state.menuOpened=action.payload
        },
        toggleSearchBar:(state,action)=>{
            state.searchBarOpened=action.payload
        },
        toggleProductPopup:(state,action)=>{
            state.productPopup=action.payload
        }
      
    }
})

export const {toggleMenu,toggleSearchBar,toggleProductPopup} = userSlice.actions

export default userSlice.reducer;
