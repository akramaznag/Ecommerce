import React from 'react'
import { useState } from 'react';
export default function useProductFilter(currentOption=null) {
    
        const [activeOption,setActiveOption]=useState(currentOption);
        const [isFilterOpened,setIsFilterOpened]=useState(false);
        const [activePriceRange,setActivePriceRange]=useState(null);
        const [inStock,setInStock]=useState(false);
      
        const clearFilter = ()=>{
            setActiveOption(null);
            setActivePriceRange(null);
            setInStock(null)
        }
    
        return {    
            activeOption,
            activePriceRange,
            inStock,
            isFilterOpened,
            setActiveOption,
            setActivePriceRange,
            setInStock,
            setIsFilterOpened,
            clearFilter,
        }
    
 
}
