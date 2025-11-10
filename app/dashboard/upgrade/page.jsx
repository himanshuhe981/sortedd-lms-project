'use client'
import React, { useEffect }  from 'react'
import { Check, Cross, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import axios from 'axios'
import { USER_TABLE } from '@/configs/schema'
import { eq } from 'drizzle-orm'
import { useUser } from '@clerk/nextjs'
import { useState } from 'react'
import { db} from '@/configs/db'
import { CometCard } from '@/components/ui/comet-card'
import DashboardHeader from '../_components/DashboardHeader'
import { CourseCountContext } from '@/app/_context/CourseCountContext'
import { useContext } from 'react'
import { SidebarDemo } from '@/app/Utils/newsidebar'

function Upgrade() {

  


  const {user}=useUser();
  const [userDetail,setUserDetail]=useState();

  useEffect(()=>{
    user&&GetUserDetail();
  },[user])

  const GetUserDetail=async()=>{
    const result=await db.select().from(USER_TABLE)
    .where(eq(USER_TABLE.email,user?.primaryEmailAddress?.emailAddress))
    console.log(result); 
    

    setUserDetail(result[0]);
  }

  console.log(userDetail,"ye wala check kar");
  

  // const OnCheckoutClick=async()=>{
  //   const result=await axios.post('/api/payment/checkout',{
  //     priceId:process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_MONTHLY
  //   });

  //   console.log(result.data);
  //   window.open(result.data?.session?.url)
    

  // }

  const OnCheckoutClick = async () => {
  try {
    const result = await axios.post(
      "/api/payment/checkout",
      {
        priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_MONTHLY,
      },
      {
        withCredentials: true, // 👈 this ensures Clerk cookies are sent
      }
    );
    console.log(result.data);

    window.open(result.data?.session?.url, "_blank");
  } catch (err) {
    console.error("Checkout error:", err);
    alert(err.response?.data?.error || "Something went wrong");
  }
};

const onPaymentManager=async()=>{
  const result=await axios.post('/api/payment/manage-payment',{
    customerId:userDetail?.customerId
  })

  console.log(result.data);
  window.open(result.data?.portalSession?.url, "_blank");
}


  return (
   
     <>
    
     
      <div>
        <h2 className='font-semibold text-2xl p-2 ml-4'>Plans</h2>
        <h2 className='ml-4 pl-2 mb-4 text-gray-700'>Upgrade your plan to generate unlimited courses</h2>
        <hr></hr>
      </div>
      
      
      <div className='flex items-center gap-8  justify-center mt-40'  >
        <CometCard rotateDepth={5} translateDepth={8} className={''}>
        <div className='border w-[270px] rounded-lg p-8 flex flex-col items-center shadow-md hover:border-black h-[320]'>
          <h2 className='text-m font-medium mb-2'>Free</h2>
          <div className='flex items-baseline mt-2'>
            <h2  className='text-3xl font-bold'>0$</h2>
            <h2 className='ml-2 text-sm text-gray-'>/month</h2>
          </div>
          <ul className='space-y-2 mt-4'>
            
            <li   className='mt-2 text-sm text-gray-700 flex items-center gap-2'> <Check className="text-[#80b007]" size={18} /> Create Up to 5 Notes</li>
            <li  className='mt-2 text-sm text-gray-700 flex items-center gap-2'><X className="text-[#80b007]" size={18} />Email Support</li>
            <li  className='mt-2 text-sm text-gray-700 flex items-center gap-2'><Check className="text-[#80b007]" size={18} />Limited Help Center Access</li>
         </ul>
         <h2 className='mt-10 text-sm text-[#80b007]'>Current plan</h2>
       
        </div></CometCard>
          <CometCard rotateDepth={5} translateDepth={8} className={''}>
         <div className='border w-[270px] h-[320] rounded-lg p-8 flex flex-col items-center shadow-md hover:border-black'>
          <h2 className='text-m font-medium mb-2'>Monthly Plan</h2>
          <div className='flex items-baseline mt-2'>
            <h2  className='text-3xl font-bold'>9.99$</h2>
            <h2 className='ml-2 text-sm text-gray-'>/month</h2>
          </div>
          <ul className='space-y-2 mt-4'>
            
            <li   className='mt-2 text-sm text-gray-700 flex items-center gap-2'> <Check className="text-[#80b007]" size={18} />Unlimited Notes Genration</li>
            <li  className='mt-2 text-sm text-gray-700 flex items-center gap-2'><Check className="text-[#80b007]" size={18} />Email Support</li>
            <li  className='mt-2 text-sm text-gray-700 flex items-center gap-2'><Check className="text-[#80b007]" size={18} />Help Center Access</li>
         </ul>
         {/* <Button className='mt-8 text-sm w-full ' onClick={OnCheckoutClick} >Get started</Button> */}
         {userDetail?.isMember==false?<Button className='mt-8 text-sm w-full bg-black hover:bg-[#BCE94C] hover:text-black ' onClick={OnCheckoutClick} >Get started</Button>
         :<Button className='mt-8 text-sm w-full bg-black hover:bg-[#BCE94C] hover:text-black ' onClick={onPaymentManager} >Manage Payment</Button>}
        </div></CometCard>
       
        
    </div></>
    
  )
}

export default Upgrade