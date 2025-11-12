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

//------------Before responsive version (Working good)-----------------------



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

// // --- 1. Import the necessary hooks ---
// import { useClerk } from "@clerk/nextjs";
// import { useRouter } from "next/navigation";


// export function SidebarDemo() {

//   // --- 2. Get the signOut function and router ---
//   const { signOut } = useClerk();
//   const router = useRouter();

//   // --- 3. Update the 'links' array ---
//   const links = [
//     {
//       label: 'DASHBOARD',
//       icon: (
//         <LayoutDashboard className=" h-6 w-6 shrink-0  text-[#BCE94C]"></LayoutDashboard>
//       ),
//       href: '/dashboard'
//     },
//     {
//       label: 'UPGRADE',
//       icon: (
//         <IconMoneybagPlus className=" h-6 w-6 shrink-0  text-[#BCE94C]" />
//       ),
//       href: '/dashboard/upgrade'
//     },
//     {
//       label: 'LOGOUT',
//       icon: (
//         <IconArrowLeft className="h-6 w-6 shrink-0 text-[#BCE94C]" />
//       ),
//       href: '#' // <-- CHANGED from '/dashboard/profile'
//     },
//   ];

//   const [open, setOpen] = useState(false);

//   // --- 4. Create the logout handler ---
//   const handleLogout = () => {
//     // This signs the user out and redirects them to the homepage
//     signOut(() => router.push('/'));
//   };

//   return (

//     <div
//       className="h-full w-fit">

//       <Sidebar open={open} setOpen={setOpen}>
//         <SidebarBody className="justify-between gap-10">
//           <div className="flex flex-1 flex-col  overflow-x-hidden overflow-y-auto ">
//             {open ? <Logo /> : <LogoIcon />}
//             <div className="mt-24 flex flex-col gap-0 hover:text-[#BCE94C]">
              
//               {/* --- 5. Modify the .map() to handle the click --- */}
//               {links.map((link, idx) => {
//                 // If it's the LOGOUT link, add an onClick handler
//                 if (link.label === 'LOGOUT') {
//                   return (
//                     <div 
//                       key={idx} 
//                       onClick={handleLogout} // <-- ADDED THIS
//                       className="cursor-pointer" // <-- ADDED THIS
//                     >
//                       <SidebarLink link={link} className={" text-4xl font-medium"} />
//                     </div>
//                   );
//                 }
                
//                 // Otherwise, render the link normally
//                 return (
//                   <div key={idx}>
//                     <SidebarLink link={link} className={" text-4xl font-medium"} />
//                   </div>
//                 );
//               })}
              
//               <div >
//                 {open?<SidebarBody className="justify-between gap-10"><Premium></Premium></SidebarBody>:null}
//               </div>
//             </div>
//           </div>
//         </SidebarBody>
//       </Sidebar>
//     </div>
//   );
// }

// // ... (Rest of your file: Logo, LogoIcon, Dashboard are unchanged) ...

// export const Logo = () => {
//   return (

//     <motion.span
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       className="font-medium whitespace-pre text-black dark:text-white mt-8   ">
//     </motion.span>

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
 
//-------------------Responsive version---------------------------------

"use client";
import React, { useState } from "react";
import { Sidebar, SidebarBody, SidebarLink } from "../../components/ui/sidebar";
import {
  IconArrowLeft,
  IconBrandTabler,
  IconMoneybagPlus,
  IconMenu2,
  IconX,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import WelcomeBanner from "../dashboard/_components/WelcomeBanner";
import CourseList from "../dashboard/_components/CourseList";
import DashboardHeader from "../dashboard/_components/DashboardHeader";
import { LayoutDashboard } from "lucide-react";
import { Premium } from "../dashboard/_components/Sidebar";
import { useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export function SidebarDemo() {
  const { signOut } = useClerk();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    {
      label: 'DASHBOARD',
      icon: (
        <LayoutDashboard className="h-6 w-6 shrink-0 text-[#BCE94C]" />
      ),
      href: '/dashboard'
    },
    {
      label: 'UPGRADE',
      icon: (
        <IconMoneybagPlus className="h-6 w-6 shrink-0 text-[#BCE94C]" />
      ),
      href: '/dashboard/upgrade'
    },
    {
      label: 'LOGOUT',
      icon: (
        <IconArrowLeft className="h-6 w-6 shrink-0 text-[#BCE94C]" />
      ),
      href: '#'
    },
  ];

  const handleLogout = () => {
    signOut(() => router.push('/'));
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button - Only shows on small screens */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-3 bg-black border border-[#BCE94C] rounded-lg text-[#BCE94C] hover:bg-[#BCE94C] hover:text-black transition-colors"
        >
          {mobileMenuOpen ? <IconX className="h-6 w-6" /> : <IconMenu2 className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <>
          <div 
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="lg:hidden fixed top-0 left-0 h-full w-80 bg-black border-r border-[#BCE94C] z-50 overflow-y-auto">
            <div className="p-6">
              {/* Mobile Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="text-[#BCE94C] text-xl font-bold">sortedd</div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#BCE94C] hover:bg-[#BCE94C] hover:text-black rounded-lg transition-colors"
                >
                  <IconX className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile Navigation Links */}
              <div className="space-y-4">
                {links.map((link, idx) => {
                  if (link.label === 'LOGOUT') {
                    return (
                      <button
                        key={idx}
                        onClick={handleLogout}
                        className="w-full flex items-center gap-4 p-4 text-white hover:text-[#BCE94C]  rounded-lg transition-colors text-lg font-medium"
                      >
                        {link.icon}
                        {link.label}
                      </button>
                    );
                  }
                  
                  return (
                    <a
                      key={idx}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-4 p-4 text-white hover:text-[#BCE94C]  rounded-lg transition-colors text-lg font-medium"
                    >
                      {link.icon}
                      {link.label}
                    </a>
                  );
                })}
              </div>

              {/* Premium Section in Mobile */}
              <div className="mt-4 text-white border border-[#BCE94C] rounded-lg">
                <Premium />
              </div>
            </div>
          </div>
        </>
      )}

      {/* Desktop Sidebar - Hidden on mobile */}
      <div className="hidden lg:block h-full w-fit">
        <Sidebar open={open} setOpen={setOpen}>
          <SidebarBody className="justify-between gap-10">
            <div className="flex flex-1 flex-col overflow-x-hidden overflow-y-auto">
              {open ? <Logo /> : <LogoIcon />}
              <div className="mt-24 flex flex-col gap-0">
                {links.map((link, idx) => {
                  if (link.label === 'LOGOUT') {
                    return (
                      <div 
                        key={idx} 
                        onClick={handleLogout}
                        className="cursor-pointer"
                      >
                        <SidebarLink link={link} className="text-4xl font-medium hover:text-[#BCE94C]" />
                      </div>
                    );
                  }
                  
                  return (
                    <div key={idx}>
                      <SidebarLink link={link} className="text-4xl font-medium hover:text-[#BCE94C]" />
                    </div>
                  );
                })}
                <div>
                  {open && (
                    <SidebarBody className="justify-between gap-10">
                      <Premium />
                    </SidebarBody>
                  )}
                </div>
              </div>
            </div>
          </SidebarBody>
        </Sidebar>
      </div>
    </>
  );
}

export const Logo = () => {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="font-medium whitespace-pre text-white mt-8"
    >
      <span></span>
    </motion.span>
  );
};

export const LogoIcon = () => {
  return (
    <div className="relative z-20 flex items-center space-x-2 py-1 text-sm font-normal text-white">
      <div className="h-8 w-8 rotate-270 shrink-0 rounded-lg bg-transparent flex items-center justify-center ">
        <span className="text-white opacity-20 font-semibold text-3xl"></span>
      </div>
    </div>
  );
};

// Dashboard component remains the same
const Dashboard = () => {
  return (
    <div className="lg:ml-4">
      <DashboardHeader />
      <WelcomeBanner />
      <CourseList />
    </div>
  );
};