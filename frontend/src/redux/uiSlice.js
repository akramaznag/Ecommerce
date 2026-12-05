import {createSlice} from "@reduxjs/toolkit";
const initialState = {
    menuOpened:false,
    searchBarOpened:false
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
        }
      
    }
})

export const {toggleMenu,toggleSearchBar} = userSlice.actions

export default userSlice.reducer;
