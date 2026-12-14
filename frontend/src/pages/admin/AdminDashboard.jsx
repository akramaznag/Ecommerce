import { useState } from "react";
import { orderStatus, products ,adminDashboardOptions ,mockOrders, adminMenuOptions, adminGeneralStatictics} from "../../static/static";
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

           {/* side bar */}


           <div className='flex w-full h-auto gap-10'>

                <div className="w-[20%] bg-green h-screen flex flex-col gap-2 border-l border-gray-400/60">

                    {
                        adminMenuOptions.map(({option,icon:Icon},index)=>{

                            return (
                                <div onClick={()=>setActiveAdminOption(option)} className={`cursor-default w-full p-3 flex items-center font-poppins gap-3 ${activeAdminOption===option? 'bg-card font-medium  border-l border-l-cream':'text-muted-foreground'}`} >

                                    <Icon className="w-4 h-4"/>
                                    <span className="text-sm first-letter:capitalize ">{option}</span>

                                </div>
                            )


                        })
                    }

                </div>

                <div className="w-[80%]  flex flex-col gap-7">

                    <div className="flex flex-col gap-2 p-5 border-b border-gray-400/60">
                        <div className="text-sm tracking-[0.16em] font-poppins text-cream uppercase">Atelier pulse</div>
                        <div  className='flex flex-col gap-y-1 text-4xl  font-fraunces  '>Dashboard overview</div>
                        <p className="text-md text-muted first-letter:capitalize" >A clear view of sales, orders and the pieces that need attention.</p>
                    </div>

                    <div className="grid grid-cols-3  gap-3 w-full">

                        {
                            adminGeneralStatictics.map(({title,value,icon:Icon},index)=>{
                                return(

                                    <div className="font-poppins col-span-1 sm:col-span-2 lg:col-span-1  p-5 h-30 border border-gray-400/60  bg-card flex flex-col gap-3 items-start justify-center">

                                      <div className="flex items-center justify-between w-full">
                                        
                                            <span className="uppercase text-small font-poppins text-muted-foreground tracking-[0.16em]">{title}</span>
                                            <Icon className="w-5 h-5 text-cream"/>
                                        
                                     </div>  

                                    <div className="font-fraunces text-4xl">{value}</div>

                                    </div>
                                )
                            })
                        }


                      


                    </div>
                  

                </div>
           </div>






           




   
   
   
       
   
   
           
   
   
   
       </div>
     )
}
