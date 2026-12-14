import {createSlice} from "@reduxjs/toolkit";
import { products ,categories} from "../static/static";

const initialState = {
    menuOpened:false,

    searchBarOpened:false,

    productPopup:false,

    category:{

        productsTotalByCategory:products.length,
        activeCategory:categories[0],

    },

    wishList:[]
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
        },
        setCategory:(state,action)=>{
            state.category=action.payload
           
        },
        
        addToWishList:(state,action)=>{


           const index = state.wishList.findIndex(
        item => item.id === action.payload.id
    );

    if (index !== -1) {
        state.wishList.splice(index, 1); // Remove product
    } else {
        state.wishList.push(action.payload); // Add product
    }

           
        }

      
    }
})

export const {toggleMenu,toggleSearchBar,toggleProductPopup,setCategory,addToWishList} = userSlice.actions;

export default userSlice.reducer;
