import { Filter, Settings, SlidersHorizontal } from 'lucide-react'
import React, { useState } from 'react'
import ProductCard from '../components/ProductCard';
import useProductFilter from '../hooks/useProductFilter';
import ProductFilterBar from '../components/ProductFilterBar';
import { options, products } from '../static/static';

export default function WalletsPage() {

     const filterProps = useProductFilter(options[1]);
       
   
     return (
       <div className='w-full   px-7 py-4  lg:px-10 flex flex-col items-center  gap-y-10 h-[1200px]'>
   
           {/* Main text */}
   
           <div className='flex items-center justify-between h-auto w-full my-20'>
                   <div className='flex flex-col  w-[60%] '>
   
                       <h1 className='text-cream text-sm font-sans uppercase tracking-[0.15em] '>The collection · 3 pieces</h1>
                       <div className='flex flex-col gap-y-1 text-4xl sm:text-5xl md:text-7xl lg:text-8xl  font-fraunces  '>Wallets</div>
   
                   </div>
   
                   <div className='w-[40%] pt-10'>
   
                           <p className='text-md text-muted first-letter:capitalize font-poppins leading-relaxed w-[90%] '>
                                   Every object is cut from full-grain Moroccan hides and finished by hand in our Fès atelier. 
                                   Expect the leather to darken, soften and become entirely yours.
                           </p>
                   </div>
   
   
           </div>
   
           {/* filter */}
   
           <ProductFilterBar filterProps={filterProps}/>
   
       
   
   
           {/*products lists  */}
            <div className='w-full gap-5 grid grid-cols-4 h-auto mt-5'>    
          
                   {/*product card */}
                       {
                           products.filter(product=>product.category==="Small Leather Goods") .map((product,index)=>{
                              return (
                                        <ProductCard key={index} product={product} />
                                )
                              })
                       }
           </div>
   
   
   
       </div>
     )
}
