
import ProductCard from '../components/ProductCard';
import { products,pricesRange} from '../static/static';
import useProductFilter from '../hooks/useProductFilter';
import pBag from "../assets/pBag.jpg";
import pBelt from "../assets/pBelt.jpg";
import pCard from "../assets/pCard.jpg";
import pWallet from "../assets/pWallet.jpg";
import { useState,useEffect } from 'react';
import { HeartIcon, MapIcon, MapPin, MapPinIcon, MessageCircle, MinusIcon, Phone, PlusIcon, RotateCcw, Truck, User } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../api/crud/CrudMethods';
import { Link } from 'react-router-dom';
import {setCategory} from "../redux/uiSlice.js";
import { useDispatch } from 'react-redux';


export default function ProductDetails() {

    const dispatch = useDispatch();

    const handleClick = (category)=>{

        const updatedCategory={

            productsTotalByCategory:products.filter(product=>product.category===category).length,
            activeCategory:category,
        }

        dispatch(setCategory(updatedCategory))

    }

    const {id}= useParams();
    
    const product=getProductById(id);

    
    const productImages = [pBag,pCard,pBelt,pWallet];

    const [activeImg,setActiveImg] = useState(product.images[0]);

    const [loadMainImg,setLoadMainImg] =useState(false);

    const [displayDeliveryInfo,setDisplayDeliveryInfo]=useState(false);

    const [selectorColor,setSelectedColor]=useState(product.colors[0]);

    const [quantity,setQuantity]=useState(1)

    const increaseQuantity = ()=> quantity < 12 && setQuantity(prev=>prev+=1);

    const decreaseQuantity = ()=> quantity > 1 && setQuantity(prev=>prev-=1);

    const handleImageChange = (image) => {
        if (image === activeImg) return;
        setLoadMainImg(false);
        setActiveImg(image);
    };

    const productSpecification =[
        {
            leather:'Full-grain veg-tan',
            dimensions:'11 × 9 cm',
            hardware:'Solid brass, hand-burnished',
            madeIn:'Fès, Morocco',
            Care:'Wipe clean, condition twice a year',
        }
    ]

    
    
   
     return (
       <div className='w-full px-7 py-4  lg:px-10 flex flex-col items-center  gap-y-10 min-h-screen'>
   

        <div className='flex flex-col gap-y-6 w-full h-auto'>

            {/* navigation menu */}
            <div className='text-small uppercase tracking-[0.16em] text-muted font-poppins flex items-center gap-x-2'>

                <Link to={'/shopAll'}>Home</Link>
                <span>/</span>
                <Link to={`/shopAll`}  onClick={()=>handleClick(product.category)}>{product.category}</Link>
                <span>/</span>
                <span className='text-black'>{product.name}</span>    
            </div>

            {/*product img and detailes container*/}

            <div className='flex flex-col gap-y-10 md:flex-row md:items-start  w-full  md:gap-x-8 '>

                {/* product main img and images */}
                <div className='w-full md:w-[52%] flex flex-col md:flex-row  gap-3 '>

                    {/* product images */}
                    <div className='flex   md:flex-col gap-5 order-2 md:order-1'>
                        {
                            productImages.map((productImg,index)=>{
                                return (
                                    <img onClick={()=>handleImageChange(productImg)} key={index} src={productImg} alt="" className={`w-20 h-25 object-cover ${productImg===activeImg ? 'opacity-100' :'opacity-50'}  transition-all duration-200 ease-in-out`}/>
                                )
                            })

                        }
                    </div>
                    <div className='w-full h-auto md:bg-red-100 md:h-[1380px] order-1 md:order-2'>
                        <img key={activeImg} onLoad={()=>setLoadMainImg(true)} src={activeImg} alt="" className={`w-full object-cover transition-all duration-300 ease-in-out ${loadMainImg ? 'opacity-100':'opacity-0'}`} />
                    </div>

                </div>

                {/*product details  */}
                <div className='w-full md:w-[48%] h-auto flex flex-col gap-y-4 bg-red md:ml-5'>

                    {/* product category */}
                    <div className='text-cream text-sm uppercase tracking-[0.15em] font-poppins'>{product.category}</div>

                    {/* product title/name */}
                    <div className='text-4xl md:text-6xl capitalize font-fraunces'>{product.name}</div>

                      {/* product price / storage */}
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
                        <div className='text-sm tracking-[0.19em] uppercase font-poppins text-muted'>{selectorColor}</div>


                      </div>

                      {/* colors button */}

                      <div className='flex items-center gap-3 mb-3'>

                        {
                            product.colors.map(clr=>{
                                return (

                                    <div onClick={()=>setSelectedColor(clr)} className='py-2 px-3 w-fit flex items-center justify-center gap-3 border border-gray-400/60'>

                                        <div  className={`w-3.5 h-3.5 rounded-full bg-${clr}`}/>
                                        <div  className='text-sm capitalize'>{clr}</div>

                                    </div>
                                );
                            })
                        }
                       

                      </div>

                      {/* quantity / add to wishlist / add to cart */}

                      <div className='flex items-center gap-3 w-full mb-5'>

                        {/* quantity */}

                        <div className='W-[30%] flex items-center h-14  w-fit border border-gray-400/60'>

                            <div className='p-4.5  hover:bg-gray-200' onClick={()=>decreaseQuantity()}>
                                <MinusIcon className='w-4 h-4' />
                            </div>

                            <div className='py-4 px-5'>
                                
                               {quantity}
                            </div>

                            <div className='p-4.5 hover:bg-gray-200' onClick={()=>increaseQuantity()} >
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
                                <img src={product.images[0]} alt="" className='w-17 h-17'/>

                                <div className=' absolute top-[-10px] right-[-10px] w-6 h-6 rounded-full bg-darkGreen flex items-center justify-center p-2'>

                                    <span className='block text-white text-sm'>{quantity}</span>

                                </div>

                            </div>


                              <div className='flex flex-col '>

                                 <div className='font-poppins text-md capitalize'>{product.name}</div>
                                 <div className='text-sm text-muted'>{selectorColor}</div>

                              </div>


                           </div>

                           {/* product price */}

                           <div className='font-poppins text-md flex items-center gap-x-1'>

                              <span className='block'>{product.price*quantity}</span>
                              <span className='block uppercase'>MAD</span>
                           </div>




                        </div>

                        {/* order form / client info */}
                        <form className='flex flex-col gap-y-4 mb-3'>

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
                        <div className='w-full h-auto flex items-center border-y border-gray-400/60 py-8 '>

                            <div className='p-2 md:p-5 w-1/3 bg-red-100 flex flex-col gap-3 justify-center items-center'>
                                <Truck className='w-4 h-4 md:w-5 md:h-5'/>
                                 <div className='text-tiny md:text-sm muted font-poppins'>24–72h delivery</div>
                            </div>
                            
                            <div className='p-2 md:p-5 w-1/3 bg-red-100 flex flex-col gap-3 justify-center items-center'>
                                <MapPinIcon className='w-4 h-4 md:w-5 md:h-5'/>
                                 <div className='text-tiny md:text-sm muted font-poppins first-letter:capitalize '>cash on delivery</div>
                            </div>
                            
                            <div className='p-2 md:p-5 w-1/3 bg-red-100 flex flex-col gap-3 justify-center items-center'>
                                <RotateCcw  className='w-4 h-4 md:w-5 md:h-5'/>
                                 <div className='text-tiny md:text-sm muted font-poppins first-letter:capitalize'>14 day returns</div>
                            </div>
                            


                        </div>

                        {/* specification / delivery specifications */}

                        <div className='w-full flex flex-col gap-y-5'>

                            <div className='w-full flex items-center gap-x-10'>
                                <div onClick={()=>setDisplayDeliveryInfo(false)} className={`text-black/70 relative uppercase text-sm tracking-[0.16em] font-medium font-poppins cursor-pointer 
                                            ${!displayDeliveryInfo ? 
                                                ' after:content[""] after:absolute after:w-full after:bg-cream after:h-[2px] after:bottom-[-7px]  after:left-0  after:origin-left' 
                                                :'text-mu'}
                                    `}>
                                    Specifications
                                </div>

                                 <div onClick={()=>setDisplayDeliveryInfo(true)} className={`text-black/70 relative uppercase text-sm tracking-[0.16em] font-medium font-poppins cursor-pointer 
                                            ${displayDeliveryInfo ? 
                                                ' after:content[""] after:absolute after:w-full after:bg-cream after:h-[2px] after:bottom-[-7px]  after:left-0  after:origin-left' 
                                                :'text-mu'}
                                    `}>
                                    Delivery in Morocco
                                </div>

                            </div>

                            <div className={`${!displayDeliveryInfo ? 'flex flex-col gap-y-3':'hidden'} `}>
                               {
                               productSpecification.map((spec, index) => (

                                    <div key={index}>
                                        
                                        {Object.entries(spec).map(([key, value]) => (

                                                <div key={key}  className="flex justify-between py-3 border-b border-gray-400/70">
                                                        <div className="capitalize text-muted text-sm font-poppins">{key}</div>
                                                        <div className='text-black/80'>{value}</div>
                                                </div>
                                             ))
                                        }
                                    </div>
                                ))
                                }


                                  
                            </div>

                            {/* delivery info */}

                            <div className={`${displayDeliveryInfo ? 'flex flex-col gap-y-3' :'hidden'}`}>

                                <div className='flex items-center'>
                                    <span className="block font-medium text-md">Casablanca, Rabat, Marrakech: </span>
                                    <span className="block text-md text-muted ml-1">24h — 30 MAD</span>

                                </div>

                                 <div className='flex items-center'>
                                    <span className="block font-medium text-md">Rest of Morocco: </span>
                                    <span className="block text-md text-muted ml-1">48–72h — 40 MAD</span>

                                </div>

                                <div className=' text-md'>
                                    <span className="font-medium capitalize">Free</span>

                                    <p className='inline ml-1 text-muted'>on every order above 500 MAD. Pay cash on delivery or by card.</p>

                                </div>
                            </div>


                        </div>


                      </div>

                    

                </div>

            </div>

            {/* you may also like section */}

               {/*products lists  */}

            <div className='flex flex-col gap-y-5  lg:h-[600px]  w-full'>

                <div className='text-5xl font-fraunces first-letter:capitalize'>
                    you may <span className='italic'> also like </span>
                </div>   

                <div className='w-full gap-5 grid grid-cols-4 h-auto mt-5  '>    
                    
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








        </div>
        
   
   
   
       </div>
     )
}
