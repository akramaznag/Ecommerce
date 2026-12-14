import React from 'react'
import google from '../../assets/google.png'
import { Link } from 'react-router-dom'

export default function RegisterPage() {
  return (
    <div className='w-full h-auto md:h-[800px] flex justify-center items-center '>

        <div className='flex bg-red flex-col items-center justify-center gap-3 w-full sm:w-[65%] h-screen'>



                {/* Page title */}
                <div className='text-sm text-cream font-poppins uppercase tracking-[0.16em]'>Your account</div>
                <div className='text-5xl  font-fraunces  first-letter:capitalize mb-3'>Join ZAYN</div>

                {/* Google auth button */}
                <div className='flex items-center justify-center gap-3 border border-gray-400/60 p-3 w-1/2  mb-3 hover:bg-cream hover:text-white transition-all duration-100 ease-in-out cursor-default'>
                    <img src={google} className='w-4 h-4' alt="" />


                    <div className='text-sm font-poppins'>

                        <span className=" capitalize">continue </span>
                        <span >with </span>
                        <span className=" capitalize">google </span>
                    </div>



                </div>

                {/* seperated line */}
                <div className='w-1/2 flex items-center gap-5  mb-3'>

                    <div className='h-0.1 w-full border border-gray-400/60'/>
                    <div>or</div>
                    <div className='h-0.1 w-full border border-gray-400/60'/>

                </div>

                {/* order form / client info */}
                <form className='flex flex-col gap-y-4 w-full  sm:w-1/2 mb-3'>

                      {/* FullName  */}

                    <div className='flex flex-col gap-3 '>

                        <label className='text-sm capitalize font-poppins flex items-center gap-x-1'>Full Name</label>

                        <input  type="text" placeholder='' className='text-sm px-4 py-2 border border-gray-400/60 h-12 w-full   focus:outline-cream' />                                   

                    </div> 


                    {/* Email  */}

                    <div className='flex flex-col gap-3 '>

                        <label className='text-sm capitalize font-poppins flex items-center gap-x-1'>Email</label>

                        <input  type="email" placeholder='' className='text-sm px-4 py-2 border border-gray-400/60 h-12 w-full   focus:outline-cream' />                                   

                    </div> 

                    
                    {/* Password  */}

                    <div className='flex flex-col gap-3 '>

                        <label className='text-sm capitalize font-poppins flex items-center gap-x-1'>Password</label>

                        <input  type="password" placeholder='' className='text-sm px-4 py-2 border border-gray-400/60 h-12 w-full focus:outline-cream' />                                   

                    </div>                 
                    
                    <button type='submit' className='text-white flex items-center justify-center gap-3  bg-darkGreen p-3 first-letter:capitalize transition-all duration-100 ease-in-out hover:opacity-90'>Create account</button>
                        
                </form>

                <Link to={'/login'} className='text-muted w-1/2 text-center text-sm first-letter:capitalize font-poppins  relative cursor-pointer 
                        after:content[""] after:absolute after:w-full after:bg-muted after:h-[1px] after:bottom-[-7px] 
                        after:left-0 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 after:ease-in-out 
                        hover:after:scale-x-100'>
                            Already have an account? sign in
                </Link>

                 </div>


       

    </div>
  )
}
