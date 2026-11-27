import { Filter, Settings, SlidersHorizontal, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard';
import { products,options ,pricesRange, sortOptions} from '../static/static';
import ProductFilterBar from '../components/ProductFilterBar';
import useProductFilter from '../hooks/useProductFilter';

export default function ShopingPage() {

 
    const filterProps = useProductFilter(options[0]);
    

  return (
    <div className='w-full   px-7 py-4  lg:px-10 flex flex-col items-center  gap-y-10 h-[1200px]'>

        {/* Main text */}

        <div className='flex flex-col md:flex-row md:items-center md:justify-between h-auto w-full my-20'>
                <div className='flex flex-col  w-full md:w-[60%] '>

                    <h1 className='text-cream text-sm font-sans uppercase tracking-[0.15em] '>The collection · 3 pieces</h1>
                    <div className='flex flex-col gap-y-1 text-4xl sm:text-5xl md:text-6xl lg:text-8xl  font-fraunces  '>All pieces</div>

                </div>

                <div className='w-full md:w-[40%] pt-10'>

                        <p className='text-md text-muted first-letter:capitalize font-poppins leading-relaxed w-full lg:w-[90%] '>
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
                        products.map((product,index)=>{
                           return (
                                     <ProductCard key={index} product={product} />
                             )
                           })
                    }
        </div>



    </div>
  )
}
