import {createSlice} from "@reduxjs/toolkit";
const initialState = {
    menuOpened:false
}

const userSlice = createSlice({
    name:"uiSlice",
    initialState,
    reducers:{
        toggleMenu:(state,action)=>{            
            state.menuOpened=action.payload
        },
      
    }
})

export const {toggleMenu} = userSlice.actions

export default userSlice.reducer;
