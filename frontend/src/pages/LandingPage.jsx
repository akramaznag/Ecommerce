import React, { useState } from 'react';
import {ArrowRight,ArrowUpRight, EyeIcon, Heart, PlusIcon, Quote, Star} from "lucide-react";
import  hero from "../assets/hero.jpg";
import pBag from "../assets/pBag.jpg";
import pBelt from "../assets/pBelt.jpg";
import pCard from "../assets/pCard.jpg";
import pWallet from "../assets/pWallet.jpg";
import atelier from "../assets/atelier.jpg";
import {secondSection} from "../static/static.js";
import { products } from '../static/static.js';
import ProductCard from '../components/ProductCard.jsx';

export default function LandingPage() {


  const comments = [
    {
      id:1,
      comment :"Bought the weekender for my husband. The stitching, the smell of the leather — you can feel the hands that made it.",
      publisher:"Salma",
      city:"rabat",
      item:"Riad Weekender"
    },
    {
      id:1,
      comment :"The Atlas belt arrived in two days, wrapped like a gift. Six months later the leather has only become more beautiful.",
      publisher:"Youssef ",
      city:"Casablanca",
      item:"Atlas Belt"
    },
    {
      id:1,
      comment :"Finally a Moroccan brand that matches European quality at an honest price. My third wallet from ZAYN.",
      publisher:"Mehdi",
      city:"Tanger",
      item:"Fès Bifold Wallet"
    },
  ]

  const [activeIndex,setActiveIndex] = useState(0);

  const activeComment = comments[activeIndex];
  

  


  return (
    <div className='h-auto w-full bg-blue'>

      {/* first section */}
      <div className='bg-red w-full flex flex-col lg:flex-row mb-22 '>

        {/* landing page Main Text */}
        <div className='mb-11 lg:mb-0  bg-green w-full lg:w-[45%] flex flex-col items-start gap-y-7 bg-red px-7 py-4  lg:px-10 slide-up'>
            <h1 className='text-cream text-sm font-sans uppercase tracking-[0.15em] '>Collection Été · No. 07</h1>
            <div className='flex flex-col gap-y-1 text-4xl sm:text-5xl md:text-7xl lg:text-8xl  font-fraunces  '>
                <div className='capitalize'>
                  carried
                </div>
                <div className='text-cream italic'>by the</div> 
                  
                <div> medina.</div>
            </div>
            <p className='w-[87%] sm:w-[60%] md:w-[50%] lg:w-[77%] text-muted '>Leather goods cut, stitched and burnished by hand in the tanneries of Fès — made to outlive the season, and the decade.</p>
             {/* landing page buttons */}

             <div className='flex flex-col sm:flex-row items-center gap-x-5 gap-y-3' >

                <div className='hover:bg-cream group duration-200 ease-in-out px-10 py-4 bg-darkGreen flex justify-center items-center gap-x-3 text-white uppercase text-xs tracking-[0.13em] font-semibold cursor-pointer'>
                    <div>shop the Collection</div> 
                    <ArrowRight className='w-4 h-4 relative group-hover:translate-x-2 duration-200 ease-in-out'/>
                  </div>

                <div className=' py-4 flex self-start  justify-center  items-center  uppercase text-xs tracking-[0.13em] font-semibold relative cursor-pointer 
                        after:content[""] after:absolute after:w-full after:bg-cream after:h-[1px] after:bottom-[10px] 
                        after:left-0 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 after:ease-in-out 
                        hover:after:scale-x-100'>
                      Meet the atelier
                </div>
             </div>

        </div>

        {/* Main IMG */}
        <div className=' w-full px-3 lg:px-0 lg:w-[55%]  relative flex justify-center'>
          <div className="relative  w-full max-w-md sm:max-w-2xl md:max-w-3xl  aspect-[4/5] md:aspect-[6/5]  rounded-t-full overflow-hidden flex justify-center">          {/* rotating text */}
              
              <img  src={hero}   alt="" className='w-full h-full object-cover object-[25%_center]' />
              
           </div>

          <div className="hidden md:flex bg-saffron w-28 h-28 rounded-full absolute right-5 top-5  items-center justify-center rotateText">

              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <path  id="textCircle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"/>
                </defs>

                <text fill="#292015"  fontSize="10" letterSpacing="3"  fontWeight="500">

                  <textPath href="#textCircle"> HANDMADE · FÈS · SINCE 1987 ·</textPath>

                </text>

              </svg>

          </div>
           
           <div className='p-3 shadow-xl w-auto bg-gray-100 flex items-center gap-x-5 absolute z-10 bottom-[-45px] left-[40px] lg:bottom-[-45px] lg:left-[-25px]'>
                <img src={pBag} alt="" className='w-12' /> 
                <div>
                  <div className='text-[10px] uppercase tracking-[0.20em] text-muted'>as worn</div>
                  <h1 className='text-sm capitalize font-fraunces tracking'>riad weekender</h1>
                  <div className='text-saffron font-light'>2890 MAD</div>
                </div>
                <ArrowUpRight className='w-4 h-4 relative bottom-1 transform-transition duration-200 ease-in-out hover:rotate-45 '/>
           </div>


        </div>

      </div>

      {/* ------------------------------------------------------------------------ */}

      {/* second section */}

      <div className='w-full grid grid-cols-2 md:grid-cols-4 mb-22'>
        {
          secondSection.map((e,index)=>{
            return (
              <div key={index} className='bg-gray border border-black/10 outline-none flex flex-col items-center justify-center gap-y-2 col-span-1 px-5 py-6 '>
                  <div className='text-cream text-2xl italic font-fraunces'>{e.title}</div>
                  <div className='uppercase tracking-[0.20em] text-[11px] text-muted text-center'>{e.desc}</div>
              </div>
            )


          })
        }
        
      </div>

      {/* ------------------------------------------------------------------------ */}

      {/* third section */}


      <div className='px-7 py-4  lg:px-10 lg:py-4 w-full mb-22'>
        {/* third section title */}
        <div className='flex flex-col md:flex-row gap-y-5 md:items-end justify-between w-full mb-16'>
            <h1 className='text-5xl md:text-7xl  first-letter:capitalize font-fraunces md:w-[30%] '>The <span className='italic'>house</span> collections</h1>
            <p className='w-[75%] md:w-[30%] text-sm text-muted tracking-wide'>Four families of objects, one leather philosophy: vegetable-tanned, slow-made, honest.</p>
        </div>

        {/* photos  */}
         
        <div className="w-full h-auto md:h-[750px] grid grid-col-1 md:grid-cols-12 md:grid-rows-2 gap-3">

          {/* Left column */}
          <div className="md:row-span-2 col-span-1 md:col-span-5 overflow-hidden relative group">
            <img
              src={pWallet}
              alt=""
              className="w-full h-full object-cover transform-transition duration-700 ease-in-out group-hover:scale-110"
            />
            {/* 1. The Gradient Overlay (Adds the light darkness at the bottom) */}
            <div className='absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none'/>
            <div className='absolute bottom-0 p-5  flex items-center justify-between w-full z-10  '>
                  {/*stock desc  */}
                  <div className='flex flex-col gap-y-1 '>
                        <div className='text-xs uppercase tracking-[0.12em] text-saffron font-poppins'>01 - 03 pieces</div>
                        <div className='text-2xl capitalize tracking-[0.12em] text-gray-100 font-fraunces '>wallets</div>
                  </div>
                  {/* item link */}
                  <div className='flex justify-center items-center p-3 rounded-full border border-white group-hover:bg-saffron transform-transition duration-700 ease-in-out'>
                    <ArrowUpRight className='w-4.5 h-4.5 text-white font-semibold group-hover:text-black'/>
                  </div>
            </div>

          </div>

          {/* Middle column */}
          <div className="flex flex-col  col-span-1 gap-3 md:row-span-2 md:col-span-4 ">

            <div className="flex-1 overflow-hidden relative group">
                <img
                  src={pBelt}
                  alt=""
                className="w-full h-full object-cover transform-transition duration-700 ease-in-out group-hover:scale-110"
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none'/>
                <div className='absolute bottom-0 p-5  flex items-center justify-between w-full z-10  '>
                    {/*stock desc  */}
                    <div className='flex flex-col gap-y-1 '>
                          <div className='text-xs uppercase tracking-[0.12em] text-saffron font-poppins'>02 - 02 pieces</div>
                          <div className='text-2xl capitalize tracking-[0.12em] text-gray-100 font-fraunces '>Belts</div>
                    </div>
                    {/* item link */}
                    <div className='flex justify-center items-center p-3 rounded-full border border-white group-hover:bg-saffron transform-transition duration-700 ease-in-out'>
                      <ArrowUpRight className='w-4.5 h-4.5 text-white font-semibold group-hover:text-black'/>
                    </div>
                </div>

            </div>
            
            

            <div className="flex-1 overflow-hidden relative group">
              <img
                src={pCard}
                alt=""
                className="w-full h-full object-cover transform-transition duration-700 ease-in-out group-hover:scale-110"
              />
              <div className='absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none'/>
              <div className='absolute bottom-0 p-5  flex items-center justify-between w-full z-10  '>
                  {/*stock desc  */}
                  <div className='flex flex-col gap-y-1 '>
                        <div className='text-xs uppercase tracking-[0.12em] text-saffron font-poppins'>04 - 04 pieces</div>
                        <div className='text-2xl capitalize tracking-[0.12em] text-gray-100 font-fraunces '>small leather goods</div>
                  </div>
                  {/* item link */}
                  <div className='flex justify-center items-center p-3 rounded-full border border-white group-hover:bg-saffron transform-transition duration-700 ease-in-out'>
                    <ArrowUpRight className='w-4.5 h-4.5 text-white font-semibold group-hover:text-black'/>
                  </div>
            </div>

            </div>

          </div>

          {/* Right column */}
          <div className="md:row-span-2 col-span-1 overflow-hidden md:col-span-3 md:rounded-t-full relative group">
            <img
              src={pBag}
              alt=""
              className="w-full h-full object-cover transform-transition duration-700 ease-in-out group-hover:scale-110"
            />
           <div className='absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none'/>
            <div className='absolute bottom-0 p-5  flex items-center justify-between w-full z-10  '>
                  {/*stock desc  */}
                  <div className='flex flex-col gap-y-1 '>
                        <div className='text-xs uppercase tracking-[0.12em] text-saffron font-poppins'>03 - 4 pieces</div>
                        <div className='text-2xl capitalize tracking-[0.12em] text-gray-100 font-fraunces '>bags</div>
                  </div>
                  {/* item link */}
                  <div className='flex justify-center items-center p-3 rounded-full border border-white group-hover:bg-saffron transform-transition duration-700 ease-in-out'>
                    <ArrowUpRight className='w-4.5 h-4.5 text-white font-semibold group-hover:text-black'/>
                  </div>
            </div>
          </div>
          

        </div>


      </div>

      {/* ------------------------------------------------------------------------ */}


      {/*fourth section */}
      <div className='px-7 py-10  w-full bg-red-100 h-auto lg:h-[750px] mb-22  lg:mb-10'>
        {/* fourth section title */}
          <div className='w-full flex flex-col md:flex-row items-start gap-y-5 md:items-center h-fit justify-between mb-16'>
                <div className='text-4xl md:text-7xl  first-letter:capitalize font-fraunces   md:w-[70%] lg:w-[90%] ' ><span className='italic '>New in</span> <span className='text-muted  '>Best sellers</span> </div>
                <div className='md:w-[30%] lg:w-[10%] flex items-center gap-2 cursor-pointer'>

                    <span className='block text-sm tracking-[0.13em] uppercase'> view all </span>
                    <ArrowRight className='w-4 h-4'/>
                  
                  </div>
          </div>

          {/* product container*/}

          <div className='w-full gap-5 grid grid-cols-4'>    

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

      {/* ------------------------------------------------------------------------ */}


      {/* fifth section */}

      <div className='px-7 py-10  w-full bg-red h-auto lg:h-[550px] mb-22'>
        <div className='flex flex-col lg:flex-row items-center w-full h-full gap-4'>

           {/* left card */}

          <div className='bg-cream w-full lg:w-[60%] h-full relative overflow-hidden'>
            <div className='absolute top-0 right-[-70px] top-[-70px] w-[300px] h-[300px] rounded-full border border-white/30 flex items-center justify-center '>

                  <div className=' top-0 right-0 w-[200px] h-[200px] rounded-full border border-white/30 flex items-center justify-center '/>

            </div>
            <div className='flex flex-col p-12 text-white w-full h-full'>

               {/* discount title */}
              <p className='text-sm uppercase tracking-[0.16em] font-poppins'>Private sale · Ends Sunday</p>
               
               {/* discount */}
               <div className='font-fraunces w-full flex flex-row'>

                <div className='bg-white w-22 h-[2px] translate-y-28'/>
                <div className='text-[170px]'>25</div>
                <div className='text-[50px]'>%</div>
               </div>

               {/* discount on products */}

              <p className='text-2xl lowercase tracking-[0.16em] font-fraunces italic mb-10'>on bags & travel pieces</p>

              {/* shop link  */}

              <div className='cursor-pointer w-fit relative flex items-center gap-3 after:content-[""] after:absolute after:w-full after:h-0.5 after:top-5 after:bg-white/30 '>
                <div className='text-xs uppercase tracking-[0.16em] font-poppins'>shop the sale</div>
                <ArrowRight className='w-4 h-4 '/>

              </div>



            </div>

          </div>

          {/* right cards */}

          <div className='bg-blue w-full lg:w-[40%] h-full flex flex-col gap-3'>


            {/* first right card */}
            <div className='w-full h-full lg:h-1/2 bg-black p-12 flex flex-col gap-3'>
                 <h1 className='text-saffron text-sm font-poppins uppercase tracking-[0.16em]'>Complimentary</h1>
                 <div className='font-fraunces italic text-3xl text-white w-50'>Your initials, hot-stamped.</div>
                 <p className='font-poppins text-sm text-white/60'>Free embossing on every wallet and card holder.</p>
            
            </div>

            {/* second right card */}

            <div className='w-full h-full lg:h-1/2 bg-white border border-gray-400/60 p-12 flex flex-col gap-5'>
                 <h1 className='text-saffron text-sm font-poppins uppercase tracking-[0.16em]'>The gift edit</h1>
                 <div className='font-fraunces text-4xl text-black w-full'>Under 500 MAD</div>
                  {/* shop link  */}
                <div className='cursor-pointer w-fit relative flex items-center gap-3 
                                after:content[""] after:absolute after:w-full after:bg-black after:h-[1px] after:bottom-[-7px] 
                                after:left-0 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 after:ease-in-out 
                                hover:after:scale-x-100'
                                
                  >
                  <div className='text-xs uppercase tracking-[0.16em] font-poppins'>Explore gifts</div>
                  <ArrowRight className='w-4 h-4 '/>
                </div>
             
            </div>

            



          </div>
        </div>

      </div>

      {/* ------------------------------------------------------------------------ */}


      {/* sixth section */}
      <div className='px-10 py-24  w-full bg-darkGreen flex flex-col gap-y-10 lg:flex-row items-center mb-22'>


          {/*Atelier img  */}
            <div className='lg:w-[50%]  relative'>
              <img className='object-cover w-full aspect-[4/5]' src={atelier} alt="" />
              <div className='hidden  absolute bottom-[-30px] z-10 right-[-22px] bg-saffron p-5 w-fit md:flex flex-col items-start justify-center gap-1'>

                <div className='text-5xl font-fraunces'>38 </div>
                <div className='text-xs uppercase tracking-[0.16em]'>years of craft</div>

              </div>

            </div>

            {/* img desc */}
            <div className='text-white w-full lg:w-auto lg:ml-25 flex flex-col gap-y-8'>

              <div className='text-sm uppercase tracking-[0.16em] text-saffron font-poppins'>Our story</div>
              <div className='text-4xl md:text-6xl font-fraunces  bg-red  gap-x-2 lg:gap-x-0 inline sm:flex lg:inline lg:w-full'>
                    <span className='text-white block '>Three generations,</span> 
                    <span className='text-saffron block italic'> one needle.</span>
              
              </div>
              <p className=' text-white/70 text-md  w-[550px] '>ZAYN began in 1987 in a single workshop overlooking the Chouara tannery. Today our twelve artisans still cut every piece by hand, using leather tanned with mimosa bark and pomegranate — the way it has been done in Fès for a thousand years.</p>
              
              {/* seperated line */}

              <div className='w-full h-0.5 bg-white/20'/>

              {/* general details */}

              <div className='flex justify-between'>
                
                  <div className='flex flex-col gap-2'>

                    <div className='text-4xl font-fraunces text-center md:text-left'>12</div>
                    <div className='text-tiny uppercase tracking-[0.16em] font-poppins text-white/60'>Artisans</div>

                  </div>
                  {/*  */}
                  <div className='flex flex-col gap-2'>

                    <div className='text-4xl font-fraunces text-center md:text-left'>7</div>
                    <div className='text-tiny uppercase tracking-[0.16em] font-poppins text-white/60'>Hours per bag</div>

                  </div>

                  {/*  */}
                  <div className='flex flex-col gap-2'>

                    <div className='text-4xl font-fraunces text-center md:text-left'>100%</div>
                    <div className='text-tiny uppercase tracking-[0.16em] font-poppins text-white/60'>Moroccan leather</div>

                  </div>

                


                

                

              </div>

              {/* Story link */}
                <div className='bg-saffron w-fit cursor-pointer p-5 flex justify-center items-center gap-3 transform-all duration-200 ease-in-out hover:bg-white text-black'>

                    <div className='text-xs uppercase tracking-[0.16em] font-poppins'>READ OUR STORY</div>
                    <ArrowRight className='w-4 h-4'/>

                </div>



            </div>

        

      </div>

      {/* ------------------------------------------------------------------------ */}

      {/* seventh section */}
      <div className='px-7 py-10  w-full h-screen flex flex-col items-center gap-y-4 justify-center '>

        {/* Quote figure  */}
        <Quote className='w-10 h-10 text-cream'/>

        {/* rating */}
        <div className='flex items-center gap-x-2'>

          {
            Array.from({length:5}).map((_,index)=>{

              const Index=index+1;
              const rating=4;

              return(

                <Star className={`w-5 h-5 text-saffron ${rating > index ? "fill-saffron" : ""} `}/>
              );

            })
          }

        </div>

         {/* reviews / testemonials */}
        <div   className='w-full h-auto flex gap-y-4 flex-col items-center justify-center'>
            {/*comment / rating desc */}
            <p key={activeIndex}  className='text-center text-3xl md:text-5xl font-fraunces  w-full lg:w-[80%] leading-relaxed slide-up'>
                “{activeComment.comment}”              
            </p>
              {/*publisher name and city*/}
            <div className='text-xs uppercase font-poppins tracking-[0.13em]'>{activeComment.publisher+" . "+ " · "+activeComment.city}</div>
                        
              {/* the purshased item */}
                        
              <div className='text-muted text-xs font-poppins'>Purchased: {activeComment.item}</div>
                        
              {/* slide button */}

              <div className='flex items-center justify-center gap-x-3 w-full '>

                {
                  comments.map((_,index)=>{
                    return (

                      <div key={index} onClick={()=>setActiveIndex(index)}  className={`${index===activeIndex ? 'bg-cream w-[10%] md:w-[5%] lg:w-[3%]':'bg-black'} h-1 w-[9%] md:w-[4%] lg:w-[2%] rounded-md transition-all duration-100 ease-in-out`}/>
                    )
                  })
                }          

              </div>
                      
            
        </div>    






       

      </div>

      {/* ------------------------------------------------------------------------ */}


    </div>
  )
}