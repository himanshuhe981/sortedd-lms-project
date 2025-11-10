// "use client";
// import React, { useState } from "react";
// import { Sidebar, SidebarBody, SidebarLink } from "../../components/ui/sidebar";
// import {
//   IconArrowLeft,
//   IconBrandTabler,
//   IconMoneybagPlus,
 
// } from "@tabler/icons-react";
// import { motion } from "motion/react";
// import WelcomeBanner from "../dashboard/_components/WelcomeBanner";
// import CourseList from "../dashboard/_components/CourseList";
// import DashboardHeader from "../dashboard/_components/DashboardHeader";
// import { LayoutDashboard } from "lucide-react";
// import { useContext } from "react";
// import { Premium } from "../dashboard/_components/Sidebar";



// export function SidebarDemo() {



//     const links=[
//         {
//             label: 'DASHBOARD',
//             // icon: LayoutDashboard,
//             icon: (
//               <LayoutDashboard className=" h-6 w-6 shrink-0  text-[#BCE94C]"></LayoutDashboard>
      
//       ),
//             href: '/dashboard'
//         },
//         {
//             label: 'UPGRADE',
//             // icon: Shield,
//                     icon: (
//         <IconMoneybagPlus className=" h-6 w-6 shrink-0  text-[#BCE94C]" />
//       ),
//             href: '/dashboard/upgrade'
//         },
//         {
//             label: 'LOGOUT',
//             // icon: UserCircle,
//                     icon: (
//         <IconArrowLeft className="h-6 w-6 shrink-0 text-[#BCE94C]" />
//       ),
//             href: '/dashboard/profile'
//         },
//     ];

//   const [open, setOpen] = useState(true);
//   return (
   
//  <div
//     className="h-full w-fit">

      

//       <Sidebar open={open} setOpen={setOpen}>
//         {/* {open?setOpen(true):null} */}
//         <SidebarBody className="justify-between gap-10">
//           <div className="flex flex-1 flex-col  overflow-x-hidden overflow-y-auto ">
//             {open ? <Logo /> : <LogoIcon />}
//             <div className="mt-24 flex flex-col gap-0 hover:text-[#BCE94C]">
//               {links.map((link, idx) => (
//                 <div key={idx}>
//                   <SidebarLink  link={link} className={" text-4xl font-medium"} />
//                 {/* {open?<hr  className="opacity-40 mt-2"></hr>:null} */}
//                 </div>
//               ))}
//               <div >
                
//                   {open?<SidebarBody className="justify-between gap-10"><Premium></Premium></SidebarBody>:null}
                
              
//             </div>
//               </div>
//           </div>

          
//         </SidebarBody>
//       </Sidebar>
     
//     </div>
//   );
// }
// export const Logo = () => {
//   return (
    
//       <motion.span
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         className="font-medium whitespace-pre text-black dark:text-white mt-8   ">
//       </motion.span>
   
//   );
// };
// export const LogoIcon = () => {
//   return (
//     <a
//       href="#"
//       className="relative z-20 flex items-center space-x-2 py-1 text-sm font-normal text-black">
//       <div
//         className="h-5 w-6   shrink-0 rounded-tl-lg rounded-tr-sm rounded-br-lg rounded-bl-sm bg-black dark:bg-white" />
//     </a>
//   );
// };

// // Dummy dashboard component with content
// const Dashboard = () => {
//   return (
  
//     <div>
//       <DashboardHeader></DashboardHeader>
//       <WelcomeBanner></WelcomeBanner>
//       <CourseList></CourseList>
      
//     </div>
//   );
// };


"use client";
import React, { useState } from "react";
import { Sidebar, SidebarBody, SidebarLink } from "../../components/ui/sidebar";
import {
  IconArrowLeft,
  IconBrandTabler,
  IconMoneybagPlus,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import WelcomeBanner from "../dashboard/_components/WelcomeBanner";
import CourseList from "../dashboard/_components/CourseList";
import DashboardHeader from "../dashboard/_components/DashboardHeader";
import { LayoutDashboard } from "lucide-react";
import { useContext } from "react";
import { Premium } from "../dashboard/_components/Sidebar";

// --- 1. Import the necessary hooks ---
import { useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";


export function SidebarDemo() {

  // --- 2. Get the signOut function and router ---
  const { signOut } = useClerk();
  const router = useRouter();

  // --- 3. Update the 'links' array ---
  const links = [
    {
      label: 'DASHBOARD',
      icon: (
        <LayoutDashboard className=" h-6 w-6 shrink-0  text-[#BCE94C]"></LayoutDashboard>
      ),
      href: '/dashboard'
    },
    {
      label: 'UPGRADE',
      icon: (
        <IconMoneybagPlus className=" h-6 w-6 shrink-0  text-[#BCE94C]" />
      ),
      href: '/dashboard/upgrade'
    },
    {
      label: 'LOGOUT',
      icon: (
        <IconArrowLeft className="h-6 w-6 shrink-0 text-[#BCE94C]" />
      ),
      href: '#' // <-- CHANGED from '/dashboard/profile'
    },
  ];

  const [open, setOpen] = useState(true);

  // --- 4. Create the logout handler ---
  const handleLogout = () => {
    // This signs the user out and redirects them to the homepage
    signOut(() => router.push('/'));
  };

  return (

    <div
      className="h-full w-fit">

      <Sidebar open={open} setOpen={setOpen}>
        <SidebarBody className="justify-between gap-10">
          <div className="flex flex-1 flex-col  overflow-x-hidden overflow-y-auto ">
            {open ? <Logo /> : <LogoIcon />}
            <div className="mt-24 flex flex-col gap-0 hover:text-[#BCE94C]">
              
              {/* --- 5. Modify the .map() to handle the click --- */}
              {links.map((link, idx) => {
                // If it's the LOGOUT link, add an onClick handler
                if (link.label === 'LOGOUT') {
                  return (
                    <div 
                      key={idx} 
                      onClick={handleLogout} // <-- ADDED THIS
                      className="cursor-pointer" // <-- ADDED THIS
                    >
                      <SidebarLink link={link} className={" text-4xl font-medium"} />
                    </div>
                  );
                }
                
                // Otherwise, render the link normally
                return (
                  <div key={idx}>
                    <SidebarLink link={link} className={" text-4xl font-medium"} />
                  </div>
                );
              })}
              
              <div >
                {open?<SidebarBody className="justify-between gap-10"><Premium></Premium></SidebarBody>:null}
              </div>
            </div>
          </div>
        </SidebarBody>
      </Sidebar>
    </div>
  );
}

// ... (Rest of your file: Logo, LogoIcon, Dashboard are unchanged) ...

export const Logo = () => {
  return (

    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="font-medium whitespace-pre text-black dark:text-white mt-8   ">
    </motion.span>

  );
};
export const LogoIcon = () => {
  return (
    <a
      href="#"
      className="relative z-20 flex items-center space-x-2 py-1 text-sm font-normal text-black">
      <div
        className="h-5 w-6   shrink-0 rounded-tl-lg rounded-tr-sm rounded-br-lg rounded-bl-sm bg-black dark:bg-white" />
    </a>
  );
};

// Dummy dashboard component with content
const Dashboard = () => {
  return (

    <div>
      <DashboardHeader></DashboardHeader>
      <WelcomeBanner></WelcomeBanner>
      <CourseList></CourseList>
      
    </div>
  );
};
 