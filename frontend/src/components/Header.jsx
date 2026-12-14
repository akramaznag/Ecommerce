import React, { useEffect, useState } from 'react'
import {Heart, Menu, Search, ShoppingBag, UserIcon} from "lucide-react";
import { useDispatch} from 'react-redux';
import {toggleMenu,toggleSearchBar,setCategory} from "../redux/uiSlice.js"
import {categories, links} from '../static/static.js'
import { Link } from 'react-router-dom';

export default function Header() {

    const dispatch = useDispatch();
    const [isScrolled,setIsScrolled]=useState(false);

    const handleClick=(category)=>{
 
 
 
        console.log( dispatch(  setCategory({activeCategory:category,productsTotalByCategory:10}) ))
 
     }

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > previousScrollY && currentScrollY >110 ) {

            console.log("User scrolling down:", currentScrollY);

            setIsScrolled(true);

        } else if (currentScrollY < previousScrollY && currentScrollY< 110) {
            console.log("User scrolling up:",currentScrollY);
            setIsScrolled(false);

        }

        previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
        window.removeEventListener("scroll", handleScroll);
    };
}, []);

  return (
   <>

     <div className='bg-black w-full h-8 overflow-hidden '>

        <div className='text-white  uppercase tracking-[0.15em] text-xs font-semibold textScroll flex items-center gap-x-5 h-8 w-full '>
            <div className='shrink-0'> Free delivery across Morocco from 500 MAD  </div>
            <div  className='text-saffron shrink-0'>✦</div>
            <div  className='shrink-0'>cash on delvery</div>
            <div  className='text-saffron shrink-0'>✦</div>
            <div className='shrink-0'>Handmade in Fès since 1987</div>
            <div  className='text-saffron shrink-0'>✦</div>
            <div className='shrink-0' >Free initials embossing on every wallet</div>


            
        </div>

     </div>
    <div className={`w-full font-poppins bg-gray-50 flex  sticky top-0 z-40 px-7 py-4  lg:px-10 lg:py-4 items-center gap-x-3 border-gray-300 ${isScrolled ? 'border-b  shadow-sm transform-all duration-200 ease-in-out':''}`} >
        {/* Header menu */}
        <div className='flex w-full lg:w-[37.5%]'>
           
           <div className='hidden lg:flex font-medium uppercase tracking-[0.30em] text-xs font-poppins gap-x-6 bg-green'>
                {categories. map((category,index)=>{
                    return(

                        <Link to={'/shopAll'} onClick={()=>handleClick(category)} key={index}  className='relative cursor-pointer 
                        after:content[""] after:absolute after:w-full after:bg-cream after:h-[1px] after:bottom-[-7px] 
                        after:left-0 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 after:ease-in-out 
                        hover:after:scale-x-100'>

                        {category=== 'Small Leather Goods' ? 'atelier':category === 'All' ? 'shop All':category}
                        
                        </Link >
                    )
                })}
           </div>

           <Menu onClick={()=>dispatch(toggleMenu(true))} className='w-5 h-5 lg:hidden'/>
           
        </div>
        {/* logo */}
        <Link to={'/'} className='flex w-full lg:w-[30%]   flex-col items-center justify-center gap-x-3  bg-green'>
            <h1 className='font-serif font-light uppercase tracking-[0.35em] text-3xl lg:text-4xl '>zayn</h1>
            <div className='uppercase text-xs tracking-[0.35em] text-center'>CASABLANCA</div>
        </Link>

        {/* options */}

        <div className='flex items-center justify-end w-full lg:w-[34%] gap-x-4 md:gap-x-6  bg-green '>

            <div onClick={()=>dispatch(toggleSearchBar(true))} className='flex items-center gap-x-2 hover:text-cream hover:cursor-default'>
                <Search className='w-4 h-4 md:w-4.5 md:h-4.5 font-sans font-semibold' />
                <div className='uppercase tracking-[0.20em] hidden md:block md:text-xs font-sans font-semibold '>search</div>
            </div>

            <Link to={'/login'} className='flex items-center gap-x-2 hover:text-cream hover:cursor-default'>
                <UserIcon className='w-4 h-4 md:w-4.5 md:h-4.5 font-sans font-semibold' />
                <div className='uppercase tracking-[0.20em] hidden md:block md:text-xs font-sans font-semibold '>login</div>
            </Link>

             <Link to={'/wishList'} className='flex items-center hover:text-cream'>
                <Heart className='w-4 h-4 md:w-4.5 md:h-4.5 font-sans font-semibold' />
            </Link>

             <div className='flex items-center gap-x-2 hover:text-cream cursor-default'>
                <ShoppingBag className='w-4 h-4 md:w-4.5 md:h-4.5 font-sans font-semibold' />
                <div className='text-xs md:text-sm'>(0)</div>
            </div>

           
        </div>
    </div>
   </> 
  )
}
