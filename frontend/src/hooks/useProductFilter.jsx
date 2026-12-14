import React from 'react'
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import {setCategory} from "../redux/uiSlice.js";
import { categories, products } from '../static/static.js';

export default function useProductFilter() {


       const dispatch = useDispatch();

        const [isFilterOpened,setIsFilterOpened]=useState(false);

        const [activePriceRange,setActivePriceRange]=useState(null);
        
        const [inStock,setInStock]=useState(false);
      
        const clearFilter = ()=>{

            const updatedCategory= {

                    productsTotalByCategory:products.length,
                    activeCategory:categories[0],
                        
                    }            
            

            dispatch(setCategory(updatedCategory))

            setActivePriceRange(null);
            setInStock(null)
        }
    
        return {    
          
            activePriceRange,
            inStock,
            isFilterOpened,
            setActivePriceRange,
            setInStock,
            setIsFilterOpened,
            clearFilter,
        }
    
 
}
