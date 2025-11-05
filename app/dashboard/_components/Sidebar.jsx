'use client'
import React, { useContext, useEffect, useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Key, LayoutDashboard, Shield, UserCircle } from 'lucide-react'
import { usePathname } from 'next/navigation';
import { Progress } from '@/components/ui/progress'
import Link from 'next/link'
import { CourseCountContext } from '@/app/_context/CourseCountContext'
import { useUser } from '@clerk/nextjs'
import axios from 'axios'




function Sidebar() {
    const {totalCourse,setTotalCourse}=useContext(CourseCountContext);

    const {user}=useUser();
    const [member,setMember]=useState([]);
    const [isPremium,setIsPremium]=useState(false);

    useEffect(()=>{
        user&&UserPata()    
    },[user])

    const UserPata=async()=>{
        
        const result=await axios.get('/api/user-details')

        setMember(result.data[0])
      
        
    }
   
    
   
    const MenuList=[
        {
            name:'Dashboard',
            icon:LayoutDashboard,
            path:'/dashboard'
        },
        {
            name:'Upgrade',
            icon:Shield,
            path:'/dashboard/upgrade'
        },
        {
            name:'Profile',
            icon:UserCircle,
            path:'/dashboard/profile'
        },

    ];

    const path=usePathname();

  return (
    <div className='h-screen shadow-md p-5'>
        <div className='flex gap-2 items-center'>
            <Image src={'/logo.svg'} alt="logo" width={25} height={25} />
            <h2 className='font-semibold text-3xl'>sortedd</h2>
        </div>
        <div className='mt-10'>
            {(member?.isMember)?<Link href={'/create'} >
                <Button className='w-full'>+ Create New</Button>
                </Link>:<>{(5-totalCourse>0)?<Link href={'/create'} >
                <Button className='w-full'>+ Create New</Button>
                </Link>:<Link href={'/dashboard/upgrade'} >
                <Button className='w-full'>+ Create New</Button>
                </Link>}</>}
            <div className='mt-5'>
                {MenuList.map((menu,index) => (

                     <Link key={index} href={menu.path}>
                        <div key={index} className={`flex gap-4 items-center p-3 hover:bg-slate-200 rounded-lg cursor-pointer mt-3 ${path==menu.path&&`bg-slate-200`}`}>
                        <menu.icon></menu.icon>
                        <h2>{menu.name}</h2>
                        </div>
                     </Link>
              
                    
                ))}
            </div>
        </div>
        <div className='border rounded-lg bg-slate-100 p-5 absolute bottom-10 w-[84%]'>
            {(member?.isMember)?<><h2 className='text-lg mb-2'>Premium Member </h2>
            </>
            :<><Progress value={(totalCourse/5)*100}/>
            <h2 className='text-sm mt-1'>{totalCourse} Out of 5 Credits used</h2>
            <Link href={'/dashboard/upgrade'} className='text-primary text-xs'>Upgrade to create more</Link></>
        }
            
        </div>
        
    </div>
  )
}

export default Sidebar

//--------------------------------------------

