import React from 'react'
import {SearchIcon, X,Upload} from "lucide-react";
import { useDispatch} from 'react-redux';
import {toggleProductPopup} from "../redux/uiSlice.js";
import { categories, products } from '../static/static.js';


export default function ProductPopUp() {

 const dispatch = useDispatch();

 const hadnleClick=(e)=>{

 if (e.currentTarget === e.target){

 dispatch(toggleProductPopup(false));

 }



 
 }


 return (
 <div onClick={(e)=>hadnleClick(e)} className='fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm overflow-y-auto'>
        <div className='w-[45%] flex flex-col min-h-screen md:h-127 overflow-y-auto bg-white px-5 md:p-8 slide-down fixed right-0'>

              <div className='w-full flex items-center justify-between mb-7'>
                  <div className='text-3xl font-fraunces first-letter:capitalize'>add product</div>
                  <X className='w-5 h-5'/>

              </div>

              {/* add product form */}
              <form className='gap-y-4 mb-3 gap-3 grid grid-cols-2'>

                  {/* Name */}

                  <div className='col-span-2 flex flex-col gap-2'>

                          <label className='text-sm capitalize font-poppins flex items-center gap-x-1'>
                          <span className='block'>Name</span>
                          <span className='block text-red-500'>*</span>
                          </label>
                          
                          <input type="text" placeholder='' className='text-sm p-2 border border-gray-400/60 w-full outline-none' /> 

                  </div> 

                  {/* Category */}

                  <div className='col-span-1 flex flex-col gap-2'>

                        <label className='text-sm capitalize font-poppins flex items-center gap-x-1'>
                        <span className='block'>category</span>
                        <span className='block text-red-500'>*</span>
                        </label>
                        
                        <input type="text" placeholder='' className='text-sm p-2 border border-gray-400/60 w-full outline-none' /> 

                  </div> 

                  {/* Storage */}

                  <div className='col-span-1 flex flex-col gap-2'>

                        <label className='text-sm capitalize font-poppins flex items-center gap-x-1'>
                        <span className='block'>stock</span>
                        <span className='block text-red-500'>*</span>
                        </label>
                        
                        <input type="text" placeholder='' className='text-sm p-2 border border-gray-400/60 w-full outline-none' /> 

                  </div> 

                  {/*Current price */}

                  <div className='col-span-1 flex flex-col gap-2'>

                      <label className='text-sm capitalize font-poppins flex items-center gap-x-1'>
                      <span className='block'>stock</span>
                      <span className='block text-red-500'>*</span>
                      </label>
                      
                      <input type="text" placeholder='' className='text-sm p-2 border border-gray-400/60 w-full outline-none' /> 

                  </div> 

                  {/*Old price */}

                  <div className='col-span-1 flex flex-col gap-2'>

                        <label className='text-sm capitalize font-poppins flex items-center gap-x-1'>
                        <span className='block'>old price</span>
                        <span className='block text-red-500'>*</span>
                        </label>
                        
                        <input type="text" placeholder='' className='text-sm p-2 border border-gray-400/60 w-full outline-none' /> 

                  </div> 

                  {/*Colors */}

                  <div className='col-span-2 flex flex-col gap-2'>

                      <label className='text-sm capitalize font-poppins flex items-center gap-x-1'>
                      <span className='block'>Colors</span>
                      <span className='block text-red-500'>*</span>
                      </label>
                      
                      <input type="text" placeholder='' className='text-sm p-2 border border-gray-400/60 w-full outline-none' /> 

                  </div> 

                  {/* photos */}

                    <div className='col-span-2 flex flex-col gap-2'>

                      <label className='text-sm capitalize font-poppins flex items-center gap-x-1'>
                      <span className='block'>Photos</span>
                      <span className='block text-red-500'>*</span>
                      </label>

                      <div className='w-full grid grid-cols-4 h-auto gap-3'>

                        <div className='w-full bg-white h-28 col-span-1 border-2 border-dashed border-gray-400/60'>one</div>
                        <div className='w-full bg-white h-28 col-span-1 border-2 border-dashed border-gray-400/60'>one</div>
                        <div className='w-full bg-white h-28 col-span-1 border-2 border-dashed border-gray-400/60'>one</div>
                        <div className='w-full bg-white h-28 col-span-1 border-2 border-dashed border-gray-400/60'>one</div>

                 

                      </div>

                      <div className='w-fit p-3 bg-white border border-gray-400/60 flex items-center justify-center gap-3 mt-3'>
                          <Upload className='w-5 h-5' />
                          <span className='block text-sm capitalize font-poppins '>upload photos  </span>

                      </div>
                  
                  </div> 
              
            

              {/* submit order button */}
              
              
              </form>

        </div>
 
 </div>
 )
}