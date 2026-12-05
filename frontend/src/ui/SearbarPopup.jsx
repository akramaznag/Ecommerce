import React from 'react'
import {SearchIcon, X} from "lucide-react";
import { useDispatch} from 'react-redux';
import {toggleSearchBar} from "../redux/uiSlice.js";
import { products } from '../static/static.js';


export default function SearbarPopup() {

  const dispatch = useDispatch();

  const hadnleClick=(e)=>{

    if (e.currentTarget === e.target){

        dispatch(toggleSearchBar(false));

    }



    
  }
  return (
    <div onClick={(e)=>hadnleClick(e)}  className='fixed inset-0 z-50  bg-ink/50 backdrop-blur-sm overflow-y-auto'>
        <div className='w-full min-h-screen  md:h-127 bg-white px-5 md:px-20 py-10 slide-down '>

            <div className='w-full h-full bg-red flex flex-col gap-y-5'>

                {/* search bar */}

                <div className='w-full h-auto relative'>
                    <SearchIcon className='w-5 h-5 md:w-7 md:h-7 absolute left-0 top-[20px] md:top-[30px] cursor-default'/>
                    <input type="text" placeholder='Wallets, belts, the weekender…' className='placeholder:text-muted placeholder:font-fraunces placeholder:italic  font-fraunces italic w-full border-b-2 border-black px-10 md:px-15 py-3 outline-none text-3xl md:text-5xl' />
                    <X onClick={()=>dispatch(toggleSearchBar(false))} className='w-5 h-5 md:w-7 md:h-7 absolute right-0 top-[20px] md:top-[30px] cursor-default'/>
                </div>

                {/* "most loved lable" */}

                <div className='text-muted text-sm font-poppins tracking-[0.16em] uppercase'>Most loved</div>

                {/* top 4 products */}

                <div className='grid grid-cols-4 gap-4'>
                    {
                        products.map(product=>{
                            return (

                               <div className='col-span-2 md:col-span-1 w-full h-auto'>

                                    <div className='w-full h-auto'>

                                        <img src={product.images[0]} alt="" className='h-[250px] object-cover w-full aspect-[4/5]'/>

                                    </div>

                                    <div className='mt-2'>

                                        <div className='text-md capitalize font-fraunces '>

                                            {product.name}

                                        </div>

                                        <div className='text-sm text-muted'>{product.price} MAD</div>
                                    </div>


                                </div>
                            )
                        })
                    }

                </div>


            </div>


        </div>
      
    </div>
  )
}
