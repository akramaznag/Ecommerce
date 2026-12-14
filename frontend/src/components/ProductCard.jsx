import {ArrowRight,ArrowUpRight, EyeIcon, Heart, PlusIcon, Quote, Star} from "lucide-react";
import { useDispatch,useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { addToWishList } from "../redux/uiSlice";
 export default function ProductCard({product}) {
     
  const wishList = useSelector(state=>state.UI.wishList);

  const dispatch = useDispatch();


  const handleWishList=(e,product)=>{

    e.preventDefault()
    
     dispatch(addToWishList(product))
  }

   return (
        
        <a href={`/product/${product.id}`} className=' h-[350px] col-span-4 sm:col-span-2  md:h-auto lg:col-span-1 bg-red  relative group mb-40 md:mb-40 lg:mb-0'>
              <div className='h-full md:h-70 overflow-hidden'>
                    <img className='absolute   inset-0 w-full h-full transform-opacity duration-700 ease-in-out object-cover opacity-100 group-hover:opacity-0 ' src={product.images[0]} alt="" />
                    <img className='absolute   inset-0 w-full h-full transform-opacity duration-700 ease-in-out object-cover opacity-0 group-hover:opacity-100' src={product.images[1]} alt="" />
               </div>

               {/* Product options */}
                                       
                <div className='absolute inset-0  flex flex-col justify-between'>

                      <div className='p-3 w-full  top-0 h-auto flex items-center justify-between '>

                            <div className='flex flex-col gap-2'>
                                {
                                  product.badges.map(badge=>{
                                        return (
                                          

                                          <div className={`text-[10px] uppercase tracking-[0.16em] font-semibold px-2 py-1 flex justify-center items-center bg-${badge.bgColor} text-${badge.textColor} w-fit`}>{badge.val}</div>
                                        )
                                  })
                                }
                            </div>
                                  
                            <div className={`  bg-white  p-3 rounded-full flex justify-center items-center w-fit `} onClick={(e)=>handleWishList(e,product)} >
                                <Heart className={`w-4 h-4  ${wishList.find(item=>item.id===product.id)? 'text-cream fill-cream': 'text-black'  }  `}/>
                            </div>

                      </div>


                      <div className='p-3 w-full translate-y-4  bottom-0 h-auto flex items-center gap-3  opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0  transform-all duration-700 ease-in-out '>

                                  {/* quick view button */}

                                <div className='bg-white w-[83%] px-3 py-2.5 flex justify-center items-center gap-3 text-black font-semibold text-tiny uppercase tracking-[0.16em]'>
                                    
                                    <EyeIcon className='w-4 h-4 text-black'/> 
                                    <div>quick view</div>
                                  </div>

                                {/*  plus button */}
                                  <div className='bg-darkGreen w-[17%] py-2.5 px-1 flex justify-center items-center'>
                                      <PlusIcon className='w-4 h-4 text-white'/>
                                  </div>


                      </div>
                </div>

                {/* Product desc */}
                <div className=' w-full h-20  bg-red  relative top-5 md:top-25 flex flex-col gap-2'>

                      {/* product title and color */}

                      <div className='flex items-center justify-between'>

                                {/* product category */}

                            <div className='text-xs text-muted uppercase font-semibold tracking-[0.16em]'>{product.category}</div>

                            <div className='flex items-center gap-1'>
                                  {
                                    product.colors.map(color=>{
                                      return (

                                        <div className={` bg-${color} w-3 h-3 rounded-full outline-none `}/>
                                      )
                                    })
                                  }
                            </div>
                      </div>

                      {/* product name */}

                      <h1 className='text-xl capitalize font-fraunces'>{product.name}</h1>

                      {/* product price */}
                      <div className={`w-full h-auto flex gap-3  ${product.originalPrice ? 'flex-col md:flex-row lg:flex-col' : 'flex-row justify-between'} `}>

                      <div className='flex items-center gap-3'>

                      {/* current price /discount */}
                      
                      <div className={`text-md ${product.originalPrice ? 'text-cream' :'text-black'} font-semibold `}>{product.price} MAD</div>

                           {product.originalPrice && <div className='text-md text-muted font-semibold line-through'>{product.originalPrice} MAD</div>}

                           {product.discount && <div className=' px-2 py-0.5 rounded-3xl flex items-center justify-center border border-cream text-cream text-xs font-semibold'>{product.discount}</div> } 
                               
                      </div>

                      {/* product status in the storage */}

                      <div className='flex items-center gap-2'>

                          <div className={`bg-${product.storage.color} w-1.5 h-1.5 rounded-full`}/>

                          <div className={`text-xs uppercase tracking-[0.14em] text-${product.storage.color} font-semibold`}>{product.storage.val}</div>
                      </div>
                    </div>


                </div>

                        



         </a>
   )
 }
 