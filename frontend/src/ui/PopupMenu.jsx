import React from 'react'
import {X} from "lucide-react";
import { useDispatch} from 'react-redux';
import {toggleMenu} from "../redux/uiSlice.js";
import { links } from '../static/static.js';

export default function PopupMenu() {
  const dispatch = useDispatch();
  return (
    <div className='fixed inset-0 z-50'  style={{ backgroundImage: "url('/images/zayn-menu-background.jpg')" }}>
      <div className='flex justify-between p-5'>
        
          <div className='flex flex-col'>
            
              {/* Menu header */}
              <h1 className='font-serif text-white font-light uppercase tracking-[0.35em] text-3xl lg:text-2xl mb-15'>zayn</h1>
              {/*Menu Links*/}

             <div className='flex flex-col gap-y-5'>
              {links.map((e,index)=>{
                                  return(

                                  <div className='flex items-center gap-x-3 cursor-pointer'>

                                      <div className='text-md text-saffron'>{"0"+(index+1)}</div>
                                      <div key={index} className=' text-5xl font-serif italic text-[#f4efe6] tracking first-letter:capitalize'>
                                        {e}                              
                                      </div>

                                  </div>  
                                  )
                              })}
             </div>

            </div>      


            {/* Close Menu */}

              
            <X onClick={()=>dispatch(toggleMenu(false))} className="text-white font-bold w-6 h-6 cursor-pointer"/>

              
      </div>
    </div>
  )
}
