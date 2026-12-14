import { Filter, Settings, SlidersHorizontal, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { products,pricesRange, sortOptions, categories} from '../static/static.js';
import {Link} from 'react-router-dom';
import {setCategory} from "../redux/uiSlice.js";
import { useDispatch ,useSelector} from 'react-redux';


export default function ProductFilterBar({filterProps}) {

    const dispatch = useDispatch();

    const category =useSelector(state=>state.UI.category);

    useEffect(()=>console.log(category),[category])

    const {isFilterOpened,setIsFilterOpened,activePriceRange,setActivePriceRange,inStock,setInStock,clearFilter}=filterProps;

    const handleClick=(category)=>{

        const updatedCategory= {
            activeCategory:category,
            productsTotalByCategory:products.filter(product=>product.category===category).length ?? 10,
            
        }



       dispatch( setCategory(updatedCategory) )

    }


  return (
      
    <div className='flex flex-col items-center  gap-y-10 w-full h-auto'>
                {/* filter container */}
    
    
                    {/* Filter */}
                    <div className='flex items-center md:flex-col  lg:flex-row lg:items-center lg:gap-x-5 h-auto w-full border-y border-gray-400/60 py-3 '>
    
                        <div className='flex items-center gap-x-5 h-auto w-full'>
                        
                            {/* filter button */}
    
                            <button onClick={()=>setIsFilterOpened(!isFilterOpened)} className='w-fit h-fit py-2 px-4 border hover:border-black  border-gray-400/60 flex items-center justify-center gap-x-2'>
                                    <SlidersHorizontal className='w-4 h-4' />
                                    <span className='block uppercase  font-poppins tracking-[0.2em] text-small '> filters </span>
                            </button>
    
                            {/* options */}
                            <div className='w-full h-auto hidden md:flex md:items-center md:gap-x-5'>
                                    {
                                        categories.map((option,index)=>{
                                        
                                            return(
                                                <div key={index} onClick={()=>handleClick(option)  } className={`w-fit px-3.5 py-2.5 rounded-full flex items-center justify-center cursor-pointer  text-small uppercase font-semibold tracking-[0.2em]   ${option===category.activeCategory && 'bg-black text-white' } `}>{option}</div>
                                        
                                            );
                                        })
                                    }
    
                            </div>
    
                        
    
                        </div>   
    
                        {/* sorting button */}
                        <select  className='w-fit flex self-end  px-3.5 py-2.5 outline-none  text-small uppercase font-semibold tracking-[0.3em] '>
                                {
                                    sortOptions.map((sortOption,index)=>{
                                        return (
                                        <option  key={index} value={sortOption.value}>{sortOption.label}</option>
                                        )
        
                                    })
                                }
                        </select>
    
    
                    
    
                    </div>
    
                    {/* Filter criterias  */}
    
                    {
                        isFilterOpened 
                        &&
                        <div className='w-full h-auto flex flex-col gap-y-10 md:gap-y-0 md:flex-row'>
                                {/* Category Filter / Left Column */}
                                <div className='flex w-full flex-col md:w-[30%] '>
    
                                    <h1 className='text-small  uppercase font-semibold  font-poppins tracking-[0.3em] mb-3'>Category</h1>
    
                                    {/* <div className='w-fit grid grid-cols-[repeat(4,max-content)] md:grid-cols-[repeat(2,max-content)] lg:grid-cols-[repeat(3,max-content)] gap-3'> */}
                                    <div className='flex flex-wrap gap-3'>

                                            {
                                                categories.filter(option => option !== 'All').map((option, index) => (
                                                    
                                                    <div key={option} onClick={()=>handleClick(option)}  className={`w-fit cursor-default px-3 text-sm font-poppins capitalize py-2 h-auto border border-gray-400/60 flex items-center justify-center ${option===category.activeCategory && 'bg-black text-white' }`}>
                                                            {option}
                                                    </div>
                                                    ))
                                                }
                                                    {/* 
                                                        <div  className='w-fit px-3 text-sm font-poppins capitalize  py-2 h-auto border border-gray-400/60 flex items-center justify-center col-span-1'>Wallets</div>
                                                        <div  className='w-fit px-3 text-sm font-poppins capitalize  py-2 h-auto border border-gray-400/60 flex items-center justify-center col-span-1'>Bags</div>
                                                        <div  className='w-fit px-3 text-sm font-poppins capitalize  py-2 h-auto border border-gray-400/60 flex items-center justify-center col-span-1'>Belts</div>
                                                        <div  className='w-fit px-3 text-sm font-poppins capitalize  py-2 h-auto border border-gray-400/60 flex items-center justify-center col-span-3'>Small leather goods</div> 
                                                    */}
    
                                    </div>
    
    
                                </div>
                                {/* ------------------------------------- */}
    
                                {/* Max Price Filter / Midlle column */}
                                <div className='flex w-full flex-col md:w-[30%] '>
    
                                    <h1 className='text-small  uppercase font-semibold  font-poppins tracking-[0.3em] mb-3'>Max Price</h1>
    
                                    <div className='flex flex-wrap gap-3'>
                                        {
                                                pricesRange.map((priceRange, index) => (
                                                    
                                                    <div onClick={()=>setActivePriceRange(priceRange)} key={index}  className={`cursor-default w-fit px-3 text-sm font-poppins capitalize py-2 h-auto border border-gray-400/60 flex items-center justify-center ${activePriceRange===priceRange ? 'bg-black text-white/80' : 'hover:bg-gray-200 '}`}>
                                                            {priceRange}
                                                    </div>
                                                    ))
                                            }
    
                                        {/* <div className='w-fit px-3 text-sm font-poppins capitalize  py-2 h-auto border border-gray-400/60 flex items-center justify-center col-span-1'>≤ 500 MAD </div>
                                        <div className='w-fit px-3 text-sm font-poppins capitalize  py-2 h-auto border border-gray-400/60 flex items-center justify-center col-span-1'>≤ 1.000 MAD </div>
                                        <div className='w-fit px-3 text-sm font-poppins capitalize  py-2 h-auto border border-gray-400/60 flex items-center justify-center col-span-1'>≤ 2.000 MAD </div>
                                        <div className='w-fit px-3 text-sm font-poppins capitalize  py-2 h-auto border border-gray-400/60 flex items-center justify-center col-span-3'>≤ 3.500 MAD</div> */}
                                    </div>
    
                                </div>
    
                                {/* ------------------------------------- */}
                                {/* Category Filter / Left Column */}
                                <div className='flex w-full md:ml-15  flex-col md:w-[30%]'>
    
                                    <h1 className='text-small  uppercase font-semibold  font-poppins tracking-[0.3em] mb-3'>Availability</h1>
    
                                    <div className='flex items-center gap-x-3'>
    
                                    <input checked={inStock?true :false} onChange={()=>setInStock(!inStock)} type='checkbox' className='accent-black w-4 h-4'/>
                                    <p className='text-[13px] first-letter:capitalize font-poppins'>hide sold out pieces</p>
                                    </div>
    
    
                                </div>
    
                        </div>
    
                    }
    
                    {/* filter tags */}
    
                    <div className='w-full h-auto flex items-center gap-2'>
    
    
                        {/* category tag */}

                         {
                            category.activeCategory!=='All' &&
                            <div className='bg-purple-200 text-black/80 rounded-full px-3 py-1.5 flex items-center gap-2 text-sm w-fit'>
                                {category.activeCategory}
                                <X className='w-3 h-3' onClick={()=>dispatch(setCategory({ productsTotalByCategory:products.length,activeCategory:categories[0]}))}/>
                            </div> 
                        }
    
    
    
                        {/* price range tag */}
    
                        {
                            activePriceRange &&
                            <div className='bg-purple-200 text-black/80 rounded-full px-3 py-1.5 flex items-center gap-2 text-sm w-fit'>
                                {activePriceRange}
                                <X className='w-3 h-3' onClick={()=>setActivePriceRange(null)}/>
                            </div> 
                        }
    
                        {/* in stock tag */}
                        {
                        inStock && 
                        <div className='bg-purple-200 text-black/80 rounded-full px-3 py-1.5 flex items-center gap-2 text-sm w-fit'>
                            in stock
                            <X className='w-3 h-3' onClick={()=>setInStock(false)}/>
                        </div> 
                        }
                        {

                               (inStock || activePriceRange || category.activeCategory !=='All') &&
                            <div  onClick={()=>clearFilter()} className='cursor-pointer bg-orange-100 text-cream rounded-full px-3 py-1.5 flex items-center gap-2 text-small uppercase tracking-[0.16em] font-poppins w-fit'>
                            clear all
                        </div> 
                            
    
                        }

    
    
    
                    </div>
    </div>
    
  )
}
