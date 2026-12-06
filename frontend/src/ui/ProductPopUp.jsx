import React from 'react'
import {SearchIcon, X} from "lucide-react";
import { useDispatch} from 'react-redux';
import {toggleProductPopup} from "../redux/uiSlice.js";
import { products } from '../static/static.js';


export default function ProductPopUp() {

  const dispatch = useDispatch();

  const hadnleClick=(e)=>{

    if (e.currentTarget === e.target){

        dispatch(toggleProductPopup(false));

    }



    
  }


  return (
    <div onClick={(e)=>hadnleClick(e)}  className='fixed inset-0 z-50  bg-ink/50 backdrop-blur-sm overflow-y-auto'>
        <div className='w-[45%] flex flex-col min-h-screen  md:h-127 bg-white px-5 md:p-8 slide-down fixed right-0'>

            <div className='w-full flex items-center justify-between'>
                <div className='text-3xl font-fraunces first-letter:capitalize'>add product</div>
                <X className='w-5 h-5'/>

            </div>

            {/* add product form  */}
                        <form className='flex flex-col gap-y-4 mb-3'>

                            {/* Client full name  */}

                            <div className='flex flex-col gap-3'>

                                <label className='text-sm capitalize font-poppins font-medium flex items-center gap-x-1'>
                                  <span className='block'>Nom Complet</span>
                                  <span className='block text-red-500'>*</span>
                                </label>

                                  
                                    <input  type="text" placeholder='Nom complet / الاسم الكامل' className='text-sm px-4 py-2 border-y border-gray-400/60 h-12 w-full outline-none' />
                                    

                            </div> 

                             {/* Phone */}

                            <div className='flex flex-col gap-3'>

                                <label className='text-sm capitalize font-poppins font-medium flex items-center gap-x-1'>
                                  <span className='block'>Téléphone</span>
                                  <span className='block text-red-500'>*</span>
                                </label>

                             
                                  
                                    <input  type="text" placeholder='Téléphone / رقم الهاتف' className='text-sm px-4 py-2 border-y border-gray-400/60 h-12 w-full outline-none' />
                                    
                             

                            </div>  

                            {/* Ville */}

                            <div className='flex flex-col gap-3'>

                                <label className='text-sm capitalize font-poppins font-medium flex items-center gap-x-1'>
                                  <span className='block'>Ville</span>
                                  <span className='block text-red-500'>*</span>
                                </label>

                                   
                                    <input  type="text" placeholder='Téléphone / رقم الهاتف' className='text-sm px-4 py-2 border-y border-gray-400/60 h-12 w-full outline-none' />
                                    

                            </div>  

                            {/* Bonus code */}

                            <input  type="text" placeholder='Code promo (facultatif)' className='text-sm px-4 py-2 border border-gray-400/60 h-12 w-full focus:outline-[1.5px] focus:outline-cream' />                 

                            {/* submit order button  */}
                          
                                
                        </form>



          


        </div>
      
    </div>
  )
}
