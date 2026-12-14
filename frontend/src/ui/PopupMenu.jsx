import React from 'react'
import {X} from "lucide-react";
import { useDispatch} from 'react-redux';
import {toggleMenu,setCategory} from "../redux/uiSlice.js";
import { categories , products} from '../static/static.js';
import { Link } from 'react-router-dom';



export default function PopupMenu() {
  const dispatch = useDispatch();

 const handleClick = (category)=>{
  
          const updatedCategory={
  
              productsTotalByCategory:products.filter(product=>product.category===category).length,
              activeCategory:category,
          }
  
          dispatch(setCategory(updatedCategory));
          dispatch(toggleMenu(false));
          
  
      }
  return (
    <div className='fixed inset-0 z-50'  style={{ backgroundImage: "url('/images/zayn-menu-background.jpg')" }}>
      <div className='flex justify-between p-5'>
        
          <div className='flex flex-col'>
            
              {/* Menu header */}
              <h1 className='font-serif text-white font-light uppercase tracking-[0.35em] text-3xl lg:text-2xl mb-15'>zayn</h1>
              {/*Menu Links*/}

             <div className='flex flex-col gap-y-5'>
                    {categories. map((category,index)=>{
                                  return(

                                  <Link to={'/shopAll'} onClick={()=>handleClick(category)} key={index} className='flex items-center gap-x-3 cursor-pointer'>

                                      <div className='text-md text-saffron'>{"0"+(index+1)}</div>
                                      <div key={index} className=' text-5xl font-serif italic text-[#f4efe6] tracking first-letter:capitalize'>
                                           {category=== 'Small Leather Goods' ? 'atelier':category === 'All' ? 'shop All':category}
                                      </div>

                                  </Link>  
                                  )
                      })
                    }
             </div>

            </div>      


            {/* Close Menu */}

              
            <X onClick={()=>dispatch(toggleMenu(false))} className="text-white font-bold w-8 h-8 cursor-pointer"/>

              
      </div>
    </div>
  )
}
