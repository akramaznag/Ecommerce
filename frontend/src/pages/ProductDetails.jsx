
import ProductCard from '../components/ProductCard';
import { products,options ,pricesRange} from '../static/static';
import useProductFilter from '../hooks/useProductFilter';
import pBag from "../assets/pBag.jpg";
import pBelt from "../assets/pBelt.jpg";
import pCard from "../assets/pCard.jpg";
import pWallet from "../assets/pWallet.jpg";
import { useState,useEffect } from 'react';
import { HeartIcon, MapIcon, MapPin, MapPinIcon, MessageCircle, MinusIcon, Phone, PlusIcon, RotateCcw, Truck, User } from 'lucide-react';


export default function ProductDetails() {

    const filterProps = useProductFilter(options[3]);
    const productImages = [pBag,pCard,pBelt,pWallet];
    const [activeImg,setActiveImg] = useState(productImages[0]);
    const [loadMainImg,setLoadMainImg] =useState(false);

    const handleImageChange = (image) => {
        if (image === activeImg) return;
        setLoadMainImg(false);
        setActiveImg(image);
    };
    
   
     return (
       <div className='w-full px-7 py-4  lg:px-10 flex flex-col items-center  gap-y-10 h-auto min-h-[1200px]'>
   

        <div className='flex flex-col gap-y-6 w-full h-auto'>

            {/* navigation menu */}
            <div className='text-small uppercase tracking-[0.16em] text-muted font-poppins'>Home / Wallets / Fès Bifold Wallet</div>

            {/*product img and detailes container*/}

            <div className='flex items-start  w-full gap-x-8 '>

                {/* product main img and images */}
                <div className='w-[52%] flex  gap-3'>

                    {/* product images */}
                    <div className='flex flex-col gap-y-5'>
                        {
                            productImages.map((productImg,index)=>{
                                return (
                                    <img onClick={()=>handleImageChange(productImg)} key={index} src={productImg} alt="" className={`w-20 h-25 object-cover ${productImg===activeImg ? 'opacity-100' :'opacity-50'}  transition-all duration-200 ease-in-out`}/>
                                )
                            })

                        }
                    </div>
                    <div className='w-full'>
                        <img key={activeImg} onLoad={()=>setLoadMainImg(true)} src={activeImg} alt="" className={`w-full object-cover transition-all duration-300 ease-in-out ${loadMainImg ? 'opacity-100':'opacity-0'}`} />
                    </div>

                </div>

                {/*product details  */}
                <div className='w-[48%] h-auto flex flex-col gap-y-4 bg-red ml-5'>

                    {/* product category */}
                    <div className='text-cream text-sm uppercase tracking-[0.15em] font-poppins'>wallets</div>

                    {/* product title/name */}
                    <div className='text-6xl capitalize font-fraunces'>Fès Bifold Wallet</div>

                    {/* product current price / original price */}
                    <div className='flex items-center gap-x-5'>

                           {/* product current price*/}

                            <div className='flex items-center gap-3 text-2xl font-semibold text-cream font-poppins uppercase'>
                                <span className='block'>600</span>
                                <span className='block'>MAD</span>
                            </div>
       
                           {/*original price */}

                            <div className='flex items-center gap-3 text-2xl font-semibold text-muted font-poppins uppercase line-through'>
                                <span className='block'>750</span>
                                <span className='block'>MAD</span>
                            </div>

                    </div>

                       {/* product status in the storage */}

                      <div className='flex items-center gap-2'>

                          <div className={`bg-success w-1.5 h-1.5 rounded-full`}/>

                          <div className={`text-xs uppercase tracking-[0.14em] text-success font-semibold`}>in stock</div>
                      </div>

                      {/* product desc */}
                      <p className=' leading-relaxed text-muted first-letter:capitalize font-poppins w-full my-5'>
                        Cut from a single hide of vegetable-tanned leather, the Fès bifold holds six cards and notes in a profile slim enough for a jacket pocket. It darkens beautifully with every season.



                      </p>

                      {/* product colors */}
                      <div className='flex items-center gap-x-1'>
                         {/* colors label  */}
                        <div className='text-sm tracking-[0.19em] uppercase font-poppins'>Color</div>

                        <div className='text-sm tracking-[0.19em] uppercase font-poppins'>-</div>

                        {/* color name */}
                        <div className='text-sm tracking-[0.19em] uppercase font-poppins text-muted'>Choclate</div>


                      </div>

                      {/* colors button */}

                      <div className='flex items-center gap-3 mb-3'>
                         <div className='py-2 px-3 w-fit flex items-center justify-center gap-3 border border-gray-400/60'>

                            <div className='w-3.5 h-3.5 rounded-full bg-cream'/>
                            <div className='text-sm capitalize'>Cognac</div>

                         </div>
                         <div className='py-2 px-3 w-fit flex items-center justify-center gap-3 border border-gray-400/60'>

                            <div className='w-3.5 h-3.5 rounded-full bg-darkBrown'/>
                            <div className='text-sm capitalize'>Choclate</div>

                         </div>

                      </div>

                      {/* quantity / add to wishlist / add to cart */}

                      <div className='flex items-center gap-3 w-full mb-5'>

                        {/* quantity */}

                        <div className='W-[30%] flex items-center h-14  w-fit border border-gray-400/60'>

                            <div className='p-4.5  hover:bg-gray-200'>
                                <MinusIcon className='w-4 h-4' />
                            </div>

                            <div className='py-4 px-5'>
                                
                               0
                            </div>

                            <div className='p-4.5 hover:bg-gray-200'>
                                <PlusIcon className='w-4 h-4'/>
                            </div>



                        </div>

                        {/* add to cart */}
                        <div className='w-[60%] flex items-center justify-center bg-darkGreen h-14'>

                            <div className='text-white uppercase text-sm font-poppins tracking-[0.16em]'>add to bag</div>

                        </div>

                        {/* add to wishlist */}
                        <div className='w-[10%] h-14 flex items-center justify-center border border-gray-400/60'>

                           <HeartIcon className='w-4 h-4 text-cream fill-cream' />


                        </div>

                      </div>

                      {/* seperating line */}

                    
                      {/* order whatssap form */}
                      <div className='flex flex-col gap-y-3'>

                        {/* form title */}

                        <div className='flex flex-col items-center border-t border-gray-400/60 gap-y-3 px-5 py-7 bg-red'>

                            <div className='text-3xl font-fraunces'>Order via whatssap</div>
                            <div className='text-xl font-poppins'>للطلب أدخل معلوماتك في الخانات أسفله</div>

                        </div>

                        
                        {/* product info */}

                        <div className='flex justify-between items-center border-y border-gray-400/60 gap-y-3  py-5 bg-red h-auto mb-3'>
                           
                           {/* product img / name / cognac */}

                           <div className='flex items-center gap-3'>

                            <div className='relative'>
                                <img src={pBag} alt="" className='w-17 h-17'/>

                                <div className=' absolute top-[-10px] right-[-10px] w-6 h-6 rounded-full bg-darkGreen flex items-center justify-center p-2'>

                                    <span className='block text-white text-sm'>1</span>

                                </div>

                            </div>


                              <div className='flex flex-col '>

                                 <div className='font-poppins text-md capitalize'>Fès Bifold Wallet</div>
                                 <div className='text-sm text-muted'>Cognac</div>

                              </div>


                           </div>

                           {/* product price */}

                           <div className='font-poppins text-md flex items-center gap-x-1'>

                              <span className='block'>590</span>
                              <span className='block uppercase'>MAD</span>
                           </div>




                        </div>

                        {/* order form / client info */}
                        <form className='flex flex-col gap-y-4'>

                            {/* Client full name  */}

                            <div className='flex flex-col gap-3'>

                                <label className='text-sm capitalize font-poppins font-medium flex items-center gap-x-1'>
                                  <span className='block'>Nom Complet</span>
                                  <span className='block text-red-500'>*</span>
                                </label>

                                <div className='flex items-center focus-within:outline-[1.5px] focus-within:outline-cream'>
                                    <div className='bg-gray-200 w-[10%] h-12 flex items-center justify-center border border-gray-400/60  '>

                                       <User className='w-7 h-6'/>

                                    </div>
                                    <input  type="text" placeholder='Nom complet / الاسم الكامل' className='text-sm px-4 py-2 border-y border-gray-400/60 h-12 w-full outline-none' />
                                    
                                </div>

                            </div> 

                             {/* Phone */}

                            <div className='flex flex-col gap-3'>

                                <label className='text-sm capitalize font-poppins font-medium flex items-center gap-x-1'>
                                  <span className='block'>Téléphone</span>
                                  <span className='block text-red-500'>*</span>
                                </label>

                                <div className='flex items-center focus-within:outline-[1.5px] focus-within:outline-cream'>
                                    <div className='bg-gray-200 w-[10%] h-12 flex items-center justify-center border border-gray-400/60  '>

                                       <Phone className='w-7 h-6'/>

                                    </div>
                                    <input  type="text" placeholder='Téléphone / رقم الهاتف' className='text-sm px-4 py-2 border-y border-gray-400/60 h-12 w-full outline-none' />
                                    
                                </div>

                            </div>  

                            {/* Ville */}

                            <div className='flex flex-col gap-3'>

                                <label className='text-sm capitalize font-poppins font-medium flex items-center gap-x-1'>
                                  <span className='block'>Ville</span>
                                  <span className='block text-red-500'>*</span>
                                </label>

                                <div className='flex items-center focus-within:outline-[1.5px] focus-within:outline-cream'>
                                    <div className='bg-gray-200 w-[10%] h-12 flex items-center justify-center border border-gray-400/60  '>

                                       <MapPin className='w-7 h-6'/>

                                    </div>
                                    <input  type="text" placeholder='Téléphone / رقم الهاتف' className='text-sm px-4 py-2 border-y border-gray-400/60 h-12 w-full outline-none' />
                                    
                                </div>

                            </div>  

                            {/* Bonus code */}

                            <input  type="text" placeholder='Code promo (facultatif)' className='text-sm px-4 py-2 border border-gray-400/60 h-12 w-full focus:outline-[1.5px] focus:outline-cream' />                 

                            {/* submit order button  */}
                            <button type='submit' className='text-white flex items-center justify-center gap-3  bg-darkGreen p-3'>

                                <MessageCircle className='w-4 h-4'/>
                                
                                <div className='flex flex-col items-center gap-y-1'>
                                    <span className='block text-md capitalize font-poppins font-medium'>order now</span>
                                    <span className='block text-lg capitalize font-poppins font-medium'>الطلب عبر واتساب</span>
                                </div>

                            </button>
                                
                        </form>

                        {/* Delivery info */}
                        <div className='w-full flex items-center'>

                            <div className='p-5 w-1/3 bg-red-100 flex flex-col gap-3 justify-center items-center'>
                                <Truck className='w-5 h-5'/>
                                 <div className='text-sm muted font-poppins'>24–72h delivery</div>
                            </div>
                            
                            <div className='p-5 w-1/3 bg-red-100 flex flex-col gap-3 justify-center items-center'>
                                <MapPinIcon className='w-5 h-5'/>
                                 <div className='text-sm muted font-poppins first-letter:capitalize'>cash on delivery</div>
                            </div>
                            
                            <div className='p-5 w-1/3 bg-red-100 flex flex-col gap-3 justify-center items-center'>
                                <RotateCcw  className='w-5 h-5'/>
                                 <div className='text-sm muted font-poppins'>14 day returns</div>
                            </div>
                            


                        </div>


                      </div>

                    

                </div>

            </div>







        </div>
        
   
   
   
       </div>
     )
}
