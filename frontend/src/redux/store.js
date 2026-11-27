import {configureStore} from "@reduxjs/toolkit";
import userSliceReducer from "./uiSlice.js"
export const store = configureStore({
    reducer:{
        UI:userSliceReducer,

    }
})