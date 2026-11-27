import React, { useEffect, useState } from 'react';
import {FaInstagram as Instagram, FaFacebookF as Facebook, FaYoutube as Youtube, FaLinkedin as Linkedin} from "react-icons/fa6";


export default function Footer() {
  return (

      <div className='text-white mt-20 w-full h-[1250px] lg:h-[700px]  px-10 py-24 relative' style={{backgroundImage: "url('/images/zayn-menu-background.jpg')" }}>

        {/* main text and title */}

        <div className='w-full h-auto flex gap-y-20 flex-col lg:flex-row lg:items-center lg:justify-between mb-15'>

                  <div className='flex flex-col gap-y-5 '>

                    <div className='text-5xl font-fraunces '>

                      <span className='block'> Letters from</span> 
                      <span className='block text-saffron italic'>the atelier.</span>

                    </div>

                    <p className='text-sm w-[70%] text-white/60'>New pieces, private sales and stories from Fès — once a month, never more.</p>
                    <form className='w-full relative'>
                      <input placeholder='your@gmail.com' type="text" name="" id=""  className='text-sm border-b border-white/60 outline-none py-2 pr-20 w-[60%]'/>
                      <button type="submit" className='absolute bottom-2 left-50 text-xs font-poppins uppercase tracking-[0.13em] text-saffron'>subscribe </button>
                    </form>

                  </div>


                  {/* footer links */}
 
                  <div className='w-full  gap-y-15 lg:gap-y-0 lg:w-[65%]  flex flex-col lg:flex-row justify-between items-start'>
                          {/* ---------------LEFT-SECTION----------------------- */}

                        
                          <div className='flex flex-col gap-y-3'>

                            <div className='text-sm uppercase text-saffron tracking-[0.16em] font-poppins mb-2 lg:mb-5'> Shop</div>
                            <div className='text-md first-letter:capitalize text-white/70'>All pieces</div>
                            <div className='text-md first-letter:capitalize text-white/70'>Wallets</div>
                            <div className='text-md first-letter:capitalize text-white/70'>Belts</div>
                            <div className='text-md first-letter:capitalize text-white/70'>Bags</div>


                          </div>


                          {/* ------------------MIDDLE-SECTION-------------------- */}

                          <div className='flex flex-col gap-y-3'>

                            <div className='text-sm uppercase text-saffron tracking-[0.16em] font-poppins mb-2 lg:mb-5'> Maison</div>
                            <div className='text-md first-letter:capitalize text-white/70'>Our atelier</div>
                            <div className='text-md first-letter:capitalize text-white/70'>Leather care</div>
                            <div className='text-md first-letter:capitalize text-white/70'>Journal</div>

                          </div>

                          {/* ------------------RIGHT-SECTION-------------------- */}

                          
                          <div className='flex flex-col gap-y-3'>

                            <div className='text-sm uppercase text-saffron tracking-[0.16em] font-poppins mb-2 lg:mb-5'> Help</div>
                            <div className='text-md first-letter:capitalize text-white/70'>Delivery in Morocco</div>
                            <div className='text-md first-letter:capitalize text-white/70'>Returns (14 days)</div>
                            <div className='text-md first-letter:capitalize text-white/70'>Contact · +212 6 24 33 27 49</div>


                          </div>
                  </div>

        </div>


        {/* seperated line */}

        <div className='w-full h-0.5 bg-white/30 mb-10'/>
        {/* --------------------------------------- */}

        {/* social media links and @copyRight */}
         
        <div className='flex flex-col gap-y-3 md:gap-y-0 md:flex-row w-full justify-between items-center '>

          {/* social media icons */}
          <div className='w-1/2 flex items-center gap-x-5'>
             <div className='w-10 h-10 flex justify-center items-center p-3 rounded-full border border-white'>
               <Instagram className='w-4 h-4'/>
             </div>
             <div className='w-10 h-10 flex justify-center items-center p-3 rounded-full border border-white'>
               <Facebook className='w-4 h-4'/>
             </div>
              <div className='w-10 h-10 flex justify-center items-center p-3 rounded-full border border-white'>
               <Linkedin className='w-4 h-4'/>
             </div>

          </div>

          {/*copyright  */}
          <div className='w-full md:w-1/2 flex justify-center  md:justify-end'>

            <p className='text-sm text-white/40'>© 2026 ZAYN Cassablanca · Handmade in Morocco</p>

          </div>


        </div>

        {/* website logo/ title */}

       <div className="absolute left-1/2 -translate-x-1/2 -bottom-8 md:-bottom-[100px]">
          <h1 className="text-[100px] md:text-[200px] lg:text-[250px] text-white/20 uppercase tracking-[0.16em] font-fraunces">
            ZAYN
          </h1>
        </div>







      </div>  
      
)
}
