// 'use client'
// import React, { useContext, useEffect, useState } from 'react'
// import Image from 'next/image'
// import { Button } from '@/components/ui/button'
// import { Key, LayoutDashboard, Shield, UserCircle } from 'lucide-react'
// import { usePathname } from 'next/navigation';
// import { Progress } from '@/components/ui/progress'
// import Link from 'next/link'
// import { CourseCountContext } from '@/app/_context/CourseCountContext'
// import { useUser } from '@clerk/nextjs'
// import axios from 'axios'




// function Sidebar() {
//     const {totalCourse,setTotalCourse}=useContext(CourseCountContext);

//     const {user}=useUser();
//     const [member,setMember]=useState([]);
//     const [isPremium,setIsPremium]=useState(false);

//     useEffect(()=>{
//         user&&UserPata()    
//     },[user])

//     const UserPata=async()=>{
        
//         const result=await axios.get('/api/user-details')

//         console.log(result,'result wala data');
        

//         setMember(result?.data[0].isMember);
//         setIsPremium(result?.data[0].isMember);
      
//          console.log(member,'memeber wala data');
//          console.log(isPremium,'memeber wala data');
//     }
   
    
   
//     const MenuList=[
//         {
//             name:'Dashboard',
//             icon:LayoutDashboard,
//             path:'/dashboard'
//         },
//         {
//             name:'Upgrade',
//             icon:Shield,
//             path:'/dashboard/upgrade'
//         },
//         {
//             name:'Profile',
//             icon:UserCircle,
//             path:'/dashboard/profile'
//         },

//     ];

//     const path=usePathname();

//   return (
//     <div className='h-screen shadow-md p-5'>
//         <div className='flex gap-2 items-center'>
//             <Image src={'/logo.svg'} alt="logo" width={25} height={25} />
//             <h2 className='font-semibold text-3xl'>sortedd</h2>
//         </div>
//         <div className='mt-10'>
//             {(member?.isMember)?<Link href={'/create'} >
//                 <Button className='w-full'>+ Create New</Button>
//                 </Link>:<>{(5-totalCourse>0)?<Link href={'/create'} >
//                 <Button className='w-full'>+ Create New</Button>
//                 </Link>:<Link href={'/dashboard/upgrade'} >
//                 <Button className='w-full'>+ Create New</Button>
//                 </Link>}</>}
//             <div className='mt-5'>
//                 {MenuList.map((menu,index) => (

//                      <Link key={index} href={menu.path}>
//                         <div key={index} className={`flex gap-4 items-center p-3 hover:bg-slate-200 rounded-lg cursor-pointer mt-3 ${path==menu.path&&`bg-slate-200`}`}>
//                         <menu.icon></menu.icon>
//                         <h2>{menu.name}</h2>
//                         </div>
//                      </Link>
              
                    
//                 ))}
//             </div>
//         </div>
//         <div className='border rounded-lg bg-slate-100 p-5 absolute bottom-10 w-[84%]'>
//             {(member?.isMember)?<><h2 className='text-lg mb-2'>Premium Member </h2>
//             </>
//             :<><Progress value={(totalCourse/5)*100}/>
//             <h2 className='text-sm mt-1'>{totalCourse} Out of 5 Credits used</h2>
//             <Link href={'/dashboard/upgrade'} className='text-primary text-xs'>Upgrade to create more</Link></>
//         }
            
//         </div>
        
//     </div>
//   )
// }

// export default Sidebar

// //--------------------------------------------

'use client'
import React, { useContext, useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, Shield, UserCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';
import { CourseCountContext } from '@/app/_context/CourseCountContext';
import { useUser } from '@clerk/nextjs';
import axios from 'axios';
// import { Separator } from '@/components/ui/separator';

import { Separator } from '@radix-ui/react-select';

function Sidebar() {
    const { totalCourse } = useContext(CourseCountContext);
    const { user, isLoaded } = useUser();
    // ✅ Use a single state variable and initialize it to null
    const [isPremiumMember, setIsPremiumMember] = useState(null);
    const path = usePathname();

    useEffect(() => {
        // ✅ Only fetch data if user is authenticated and the state has not been set
        if (user && isPremiumMember === null) {
            fetchUserDetails();
        }
    }, [user, isPremiumMember]);

    const fetchUserDetails = async () => {
        try {
            const result = await axios.get('/api/user-details');
            console.log(result, 'result wala data');
            // ✅ Set the state with the boolean value directly
            setIsPremiumMember(result?.data[0]?.isMember);
            // ✅ Log the state value after a delay to see the updated value
            // (or rely on the component re-rendering)
            console.log(result?.data[0]?.isMember, 'isPremiumMember wala data');
        } catch (error) {
            console.error("Failed to fetch user details:", error);
            setIsPremiumMember(false); // Default to non-premium on error
        }
    };

    const MenuList = [
        {
            name: 'Dashboard',
            icon: LayoutDashboard,
            path: '/dashboard'
        },
        {
            name: 'Upgrade',
            icon: Shield,
            path: '/dashboard/upgrade'
        },
        {
            name: 'Profile',
            icon: UserCircle,
            path: '/dashboard/profile'
        },
    ];

    // ✅ Handle the loading state and display a loading indicator
    if (!isLoaded || isPremiumMember === null) {
        return (
            <div className='h-screen shadow-md p-5 flex items-center justify-center'>
                <p>Loading...</p>
            </div>
        );
    }
    
    // ✅ Check for isPremiumMember directly
    const showPremiumFeatures = isPremiumMember;

    return (
        <div className='h-screen shadow-md p-5 relative'>
            <div className='flex gap-2 items-center'>
                <Image src={'/logo.svg'} alt="logo" width={25} height={25} />
                <h2 className='font-semibold text-3xl'>sortedd</h2>
            </div>

            <div className='mt-10'>
                {/* Corrected logic for the create button */}
                {showPremiumFeatures || (5 - totalCourse > 0) ? (
                    <Link href={'/create'}>
                        <Button className='w-full'>+ Create New</Button>
                    </Link>
                ) : (
                    <Link href={'/dashboard/upgrade'}>
                        <Button className='w-full'>+ Create New</Button>
                    </Link>
                )}
                
                <div className='mt-5'>
                    {MenuList.map((menu, index) => (
                        <Link key={index} href={menu.path}>
                            <div className={`flex gap-4 items-center p-3 hover:bg-slate-200 rounded-lg cursor-pointer mt-3 ${path === menu.path && `bg-slate-200`}`}>
                                <menu.icon />
                                <h2>{menu.name}</h2>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className='border rounded-lg bg-slate-100 p-5 absolute bottom-10 w-[84%]'>
                {/* Corrected logic for the bottom section */}
                {showPremiumFeatures ? (
                    <h2 className='text-lg mb-2'>Premium Member</h2>
                ) : (
                    <>
                        <Progress value={(totalCourse / 5) * 100} />
                        <h2 className='text-sm mt-1'>{totalCourse} Out of 5 Credits used</h2>
                        <Link href={'/dashboard/upgrade'} className='text-primary text-xs'>Upgrade to create more</Link>
                    </>
                )}
            </div>
        </div>
    );
}

export default Sidebar;

