import { useState } from "react";
import { orderStatus, products ,adminDashboardOptions ,mockOrders} from "../../static/static";
import { Pencil, PlusIcon, Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";
import {toggleProductPopup} from "../../redux/uiSlice";



export default function AdminDashboard() {

    const [activeAdminOption,setActiveAdminOption]=useState(adminDashboardOptions[0]);
    const [activeStatus,setActiveStatus] = useState(orderStatus[0]);
    const dispatch = useDispatch();
    
       
   
     return (
       <div className='w-full   px-7 py-4  lg:px-10 flex flex-col items-center  gap-y-10 min-h-screen'>
   
           {/* Main text */}
   
           <div className='flex flex-col md:flex-row md:items-center md:justify-between h-auto w-full mt-10  border-b pb-5 border-gray-400/60'>
                   <div className='flex flex-col   gap-y-2'>
   
                       <h1 className='text-cream text-sm font-sans uppercase tracking-[0.15em] '>Atelier office</h1>
                       <div className='flex flex-col gap-y-1 text-5xl  font-fraunces  '>Admin dashboard</div>
   
                   </div>
      
                    <div className="mt-3 md:mt-10 uppercase text-sm font-poppins tracking-[0.14em] ">My Account</div>
   
           </div>

           {/* general statictics */}

           <div className="grid grid-cols-4  gap-3 w-full">

                <div className="col-span-4 sm:col-span-2 lg:col-span-1  p-5 h-30 border border-gray-400/60  bg-red-100 flex flex-col gap-3 items-start justify-center">

                  <div className="uppercase text-sm font-poppins text-muted tracking-[0.16em]">orders</div>
                  <div className="font-fraunces text-4xl">5</div>

                </div>

                {/*  */}

                <div className="col-span-4 sm:col-span-2 lg:col-span-1  p-5 h-30 border border-gray-400/60  bg-red-100 flex flex-col gap-3 items-start justify-center">

                  <div className="uppercase text-sm font-poppins text-muted tracking-[0.16em]">pending</div>
                  <div className="font-fraunces text-4xl">1</div>

                </div>

                {/*  */}

                <div className="col-span-4 sm:col-span-2 lg:col-span-1  p-5 h-30 border border-gray-400/60  bg-red-100 flex flex-col gap-3 items-start justify-center">

                  <div className="uppercase text-sm font-poppins text-muted tracking-[0.16em]">revenue</div>
                  <div className="font-fraunces text-4xl">4.480 MAD</div>

                </div>

                 {/*  */}

                <div className="col-span-4 sm:col-span-2 lg:col-span-1  p-5 h-30 border border-gray-400/60 bg-red-100 flex flex-col gap-3 items-start justify-center">

                  <div className="uppercase text-sm font-poppins text-muted tracking-[0.16em]">customers</div>
                  <div className="font-fraunces text-4xl">4.480 MAD</div>

                </div>

           </div>

           {/* admin panel functionalities */}
           <div className="w-full h-auto flex flex-col gap-y-8">

                <div className="w-full flex items-center gap-x-7 py-3 border-b border-gray-400/60">

                        <div onClick={()=>setActiveAdminOption(adminDashboardOptions[0])} className={`w-fit text-black/70 relative uppercase text-sm tracking-[0.16em] font-medium font-poppins cursor-pointer                                  
                                            ${activeAdminOption ===  adminDashboardOptions[0] ? 'after:content[""] after:absolute after:w-full after:bg-cream after:h-[2px] after:bottom-[-13px]  after:left-0  after:origin-left' : ''}  `}>
                                orders
                        </div>

                        <div onClick={()=>setActiveAdminOption(adminDashboardOptions[1])} className={`w-fit text-black/70 relative uppercase text-sm tracking-[0.16em] font-medium font-poppins cursor-pointer                                  
                                            ${activeAdminOption ===  adminDashboardOptions[1] ? 'after:content[""] after:absolute after:w-full after:bg-cream after:h-[2px] after:bottom-[-13px]  after:left-0  after:origin-left' : ''}  `}>
                                products
                        </div>


                    

                </div>

                {/* order status buttons */}
                {

                    activeAdminOption === adminDashboardOptions[0] && 

                        <div className="w-full h-auto flex items-center gap-3 "> 

                        {
                                    orderStatus.map((status,index)=>{
                                        return (

                                            <div onClick={()=>setActiveStatus(status)} key={index} className={` ${ activeStatus === status ? ' bg-darkGreen text-white': 'bg-white text-black' } w-fit cursor-pointer font-poppins border border-gray-400/60 px-5 py-2 flex items-center justify-center text-small uppercase tracking-[0.16em]` }>

                                                {status}


                                            </div>
                                        )
                                    })
                        }



                        </div>
                        
                }
                {/* products total / add product button   */}
                {

                    activeAdminOption === adminDashboardOptions[1] && 

                        <div className="w-full h-auto flex justify-between items-end gap-3 "> 
                        <div className="text-sm text-muted tracking-[0.13em]">12 products</div>                 
                        <div  onClick={()=>dispatch(toggleProductPopup(true))} className='bg-darkGreen text-white w-fit cursor-pointer font-poppins border border-gray-400/60 px-5 py-2 flex items-center justify-center gap-x-2 text-small uppercase tracking-[0.16em]'>

                                <PlusIcon className="w-4 h-4"/>
                                <span className="block">add product</span>

                        </div>                

                        </div>
                        
                }

            {/* table  */}

                <div className="flex flex-col w-full">


                    {
                        activeAdminOption === adminDashboardOptions[0] &&

                        // orders table

                            <div className="w-full overflow-x-auto rounded-sm border border-[#e5dfd3] bg-[#faf7f2] font-poppins text-[#1f1d1a]">
                            <div className="min-w-[820px]">
                                {/* Header */}
                                <div className="grid grid-cols-[2.2fr_1.2fr_1.4fr_0.8fr_1.2fr_auto] items-center gap-4 border-b border-[#e5dfd3] bg-[#f2ede4] px-6 py-3.5 text-xs uppercase tracking-[0.16em] text-[#3a3630]">
                                    <div>date</div>
                                    <div>customer</div>
                                    <div>product</div>
                                    <div>total</div>
                                    <div>status</div>
                                </div>

                                {/* Rows */}
                                {mockOrders.map((order, index) => {
                            

                                return (
                                    <div  key={index}
                                    className="grid grid-cols-[2.2fr_1.2fr_1.4fr_0.8fr_1.2fr_auto] items-center gap-4 border-b border-[#ece7dc] px-6 py-4 text-sm last:border-b-0"
                                    >
                                            {/* order */}
                                            <div className="flex items-center gap-4 min-w-0">
                                            
                                                <span className="truncate font-medium text-[#181613]">
                                                {order.customer.name}
                                                </span>
                                            </div>

                                            {/* product */}

                                            <div className="truncate text-[#2d2a26]">

                                                {
                                                    
                                                    order.items[0]['name']
                                                
                                                }

                                            </div>

                                            {/* orders tota */}
                                            <div className="flex flex-wrap items-baseline gap-2 tabular-nums">

                                                <span className="text-[#181613]">{  order.items[0]['name']}</span>
                                            
                                                
                                            </div>

                                            {/* Stock */}
                                            <div className="tabular-nums text-[#2d2a26]">

                                                {order.items.reduce((total,item)=>{

                                                    return total+item.price*item.quantity

                                                },0)}

                                            </div>

                                            {/* order status */}
                                            <select className="capitalize py-1 px-2 w-fit border border-gray-400/60" name="" id="">
                                                {
                                                    orderStatus.map((status,index)=>{
                                                        return <option className="" key={index} value={status}>{status}</option>
                                                    })
                                                }
                                                
                                            </select>
                                        
                                    </div>
                                );
                                })}
                            </div>
                            </div>


                    }



                    {
                        activeAdminOption === adminDashboardOptions[1] &&

                            // products table

                            <div className="w-full overflow-x-auto rounded-sm border border-[#e5dfd3] bg-[#faf7f2] font-poppins text-[#1f1d1a]">
                            <div className="min-w-[820px]">
                                {/* Header */}
                                <div className="grid grid-cols-[2.2fr_1.2fr_1.4fr_0.8fr_auto] items-center gap-4 border-b border-[#e5dfd3] bg-[#f2ede4] px-6 py-3.5 text-xs uppercase tracking-[0.16em] text-[#3a3630]">
                                <div>Product</div>
                                <div>Category</div>
                                <div>Price</div>
                                <div>Stock</div>
                                <div className="w-[76px]" aria-hidden="true" />
                                </div>

                                {/* Rows */}
                                {products.map((product, index) => {
                            

                                return (
                                    <div
                                    key={product.id ?? index}
                                    className="grid grid-cols-[2.2fr_1.2fr_1.4fr_0.8fr_auto] items-center gap-4 border-b border-[#ece7dc] px-6 py-4 text-sm last:border-b-0"
                                    >
                                    {/* Product */}
                                    <div className="flex items-center gap-4 min-w-0">
                                        <img
                                        src={product.images?.[0]}
                                        alt={product.name}
                                        className="h-11 w-11 shrink-0 rounded-sm object-cover bg-[#ebe5d8]"
                                        />
                                        <span className="truncate font-medium text-[#181613]">
                                        {product.name}
                                        </span>
                                    </div>

                                    {/* Category */}
                                    <div className="truncate text-[#2d2a26]">
                                        {product.category}
                                    </div>

                                    {/* Price (+ optional compare-at price) */}
                                    <div className="flex flex-wrap items-baseline gap-2 tabular-nums">
                                        <span className="text-[#181613]">{product.price}</span>
                                        {product.compareAtPrice && (
                                        <span className="text-xs text-[#8c857b] line-through">
                                            {product.compareAtPrice}
                                        </span>
                                        )}
                                    </div>

                                    {/* Stock */}
                                    <div className="tabular-nums text-[#2d2a26]">
                                        {product.stock}
                                    </div>

                                

                                    {/* Actions */}
                                    <div className="flex items-center gap-2">
                                        <button
                                        type="button"
                                        onClick={() => onEdit?.(product)}
                                        aria-label={`Edit ${product.name}`}
                                        className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#ddd6c8] bg-[#faf7f2] text-[#2d2a26] transition hover:bg-[#efeae0]"
                                        >
                                        <Pencil className="h-3.5 w-3.5" />
                                        </button>
                                        <button
                                        type="button"
                                        onClick={() => onDelete?.(product)}
                                        aria-label={`Delete ${product.name}`}
                                        className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#ddd6c8] bg-[#faf7f2] text-[#c93b2b] transition hover:bg-[#fdf2f0]"
                                        >
                                        <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                    </div>
                                );
                                })}
                            </div>
                            </div>
                    }



                </div>

           </div>




           




   
   
   
       
   
   
           
   
   
   
       </div>
     )
}
