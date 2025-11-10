"use client";
import React, { useState } from "react";
import { Sidebar, SidebarBody, SidebarLink } from "../../components/ui/sidebar";
import {
  IconArrowLeft,
  IconBrandTabler,
  IconMoneybagPlus,
  IconSettings,
  IconUserBolt,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import WelcomeBanner from "../dashboard/_components/WelcomeBanner";
import CourseList from "../dashboard/_components/CourseList";
import DashboardHeader from "../dashboard/_components/DashboardHeader";
import { Button } from "@/components/ui/button";
import { LayoutDashboard } from "lucide-react";
import { useContext } from "react";
import { Premium } from "../dashboard/_components/Sidebar";



export function SidebarDemo() {

    
//   const links = [
//     {
//       label: "Dashboard",
//       href: "#",
//       icon: (
//         <IconBrandTabler className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
//       ),
//     },
//     {
//       label: "Profile",
//       href: "#",
//       icon: (
//         <IconUserBolt className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
//       ),
//     },
//     {
//       label: "Settings",
//       href: "#",
//       icon: (
//         <IconSettings className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
//       ),
//     },
//     {
//       label: "Logout",
//       href: "#",
//       icon: (
//         <IconArrowLeft className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
//       ),
//     },
//   ];


    const links=[
        {
            label: 'DASHBOARD',
            // icon: LayoutDashboard,
            icon: (
              <LayoutDashboard className=" h-6 w-6 shrink-0  text-[#BCE94C]"></LayoutDashboard>
      
      ),
            href: '/dashboard'
        },
        {
            label: 'UPGRADE',
            // icon: Shield,
                    icon: (
        <IconMoneybagPlus className=" h-6 w-6 shrink-0  text-[#BCE94C]" />
      ),
            href: '/dashboard/upgrade'
        },
        {
            label: 'LOGOUT',
            // icon: UserCircle,
                    icon: (
        <IconArrowLeft className="h-6 w-6 shrink-0 text-[#BCE94C]" />
      ),
            href: '/dashboard/profile'
        },
    ];

  const [open, setOpen] = useState(true);
  return (
    // <div
    //   className={cn(
    //     "mx-auto flex w-full max-w-7xl flex-1 flex-col overflow-hidden rounded-md border border-neutral-200 bg-gray-100 md:flex-row dark:border-neutral-700 dark:bg-neutral-800",
    //     // for your use case, use `h-screen` instead of `h-[60vh]`
    //     "h-[60vh]"
    //   )}>
 <div
    className="h-full w-fit">

      

      <Sidebar open={open} setOpen={setOpen}>
        {/* {open?setOpen(true):null} */}
        <SidebarBody className="justify-between gap-10">
          <div className="flex flex-1 flex-col  overflow-x-hidden overflow-y-auto ">
            {open ? <Logo /> : <LogoIcon />}
            <div className="mt-24 flex flex-col gap-0 hover:text-[#BCE94C]">
              {links.map((link, idx) => (
                <div key={idx}>
                  <SidebarLink  link={link} className={" text-4xl font-medium"} />
                {/* {open?<hr  className="opacity-40 mt-2"></hr>:null} */}
                </div>
              ))}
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
export const Logo = () => {
  return (
    
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-medium whitespace-pre text-black dark:text-white mt-8   ">
          {/* <img
        src="/LOGO_Sortedd.White_ai_1.svg"
        alt="Logo"
        className="h w-full"
          /> */}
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
    // <div className="flex flex-col">
    //   <div
    //     className="flex h-full w-full flex-1 flex-col gap-2 rounded-tl-2xl border border-neutral-200 bg-white p-2 md:p-10 dark:border-neutral-700 dark:bg-neutral-900">
    //     <div className="flex gap-2">
    //       {[...new Array(4)].map((i, idx) => (
    //         <div
    //           key={"first-array-demo-1" + idx}
    //           className="h-20 w-full animate-pulse rounded-lg bg-gray-100 dark:bg-neutral-800"></div>
    //       ))}
    //     </div>
    //     <div className="flex flex-1 gap-2">
    //       {[...new Array(2)].map((i, idx) => (
    //         <div
    //           key={"second-array-demo-1" + idx}
    //           className="h-full w-full animate-pulse rounded-lg bg-gray-100 dark:bg-neutral-800"></div>
    //       ))}
    //     </div>
    //    </div>

      
    // </div>
    <div>
      <DashboardHeader></DashboardHeader>
      <WelcomeBanner></WelcomeBanner>
      <CourseList></CourseList>
      
    </div>
  );
};



 