// import { UserButton } from '@clerk/nextjs'
// import React from 'react'
// import Link from "next/link"
// import { SlashIcon } from "lucide-react"
// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbPage,
//   BreadcrumbSeparator,
// } from "@/components/ui/breadcrumb"

// function DashboardHeader() {
//   return (
//     <div className='pl-12 pt-4 pb-4 pr-12 flex justify-between rounded-3xl'>
//         <Breadcrumb>
//       <BreadcrumbList>
//         <BreadcrumbItem>
//           <BreadcrumbLink asChild>
//             <Link href="./../../dashboard">Dashboard</Link>
//           </BreadcrumbLink>
//         </BreadcrumbItem>
//         <BreadcrumbSeparator>
//           <SlashIcon />
//         </BreadcrumbSeparator>
//         <BreadcrumbItem>
//           <BreadcrumbLink asChild>
//             <Link href="/components">Components</Link>
//           </BreadcrumbLink>
//         </BreadcrumbItem>
//         <BreadcrumbSeparator>
//           <SlashIcon />
//         </BreadcrumbSeparator>
//         <BreadcrumbItem>
//           <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
//         </BreadcrumbItem>
//       </BreadcrumbList>
//     </Breadcrumb>
//         <UserButton></UserButton>
//     </div>
//   )
// }

// export default DashboardHeader

// 'use client' // Must be a client component to read the URL

// import { UserButton } from '@clerk/nextjs'
// import React from 'react'
// import Link from "next/link"
// import { SlashIcon } from "lucide-react"
// import { usePathname } from 'next/navigation' // Import the hook
// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbPage,
//   BreadcrumbSeparator,
// } from "@/components/ui/breadcrumb"
// import Image from 'next/image'

// // Helper function to capitalize
// function capitalize(str) {
//   if (!str) return "";
//   return str.charAt(0).toUpperCase() + str.slice(1);
// }

// function DashboardHeader() {
//   const pathname = usePathname(); // e.g., "/course/5ecedb05.../quiz"
//   const segments = pathname.split('/').filter(Boolean); // e.g., ["course", "5ecedb05...", "quiz"]

//   // We will build a new, clean breadcrumb list
//   const breadcrumbs = [];

//   if (segments[0] === 'dashboard') {
//     // Case 1: We are on the dashboard
//     breadcrumbs.push({ name: 'Dashboard', href: '/dashboard' });

//   } else if (segments[0] === 'course' && segments[1]) {
//     // Case 2: We are inside a course
//     const courseId = segments[1];
//     const studyType = segments[2]; // e.g., "quiz", "notes", or undefined

//     // Add "Dashboard" as the root link
//     breadcrumbs.push({ name: 'Dashboard', href: '/dashboard' });
    
//     // Add "Course" which links back to the course root
//     breadcrumbs.push({ name: 'Course', href: `/course/${courseId}` });

//     if (studyType) {
//       // If we are in a sub-page (quiz, notes), add it
//       breadcrumbs.push({ name: capitalize(studyType), href: `/course/${courseId}/${studyType}` });
//     }
//   } else {
//     // Fallback for any other page (e.g., /profile)
//     // This just shows the segments as-is
//     let href = '';
//     segments.forEach(segment => {
//       href += `/${segment}`;
//       breadcrumbs.push({ name: capitalize(segment), href });
//     });
//   }

//   return (
//     <div className='flex justify-between pl-12 pt-4 pb-4 pr-12 mt-8 ml-24 mr-16 items-center'>
//       <div className=' '>
//       <Breadcrumb >
//         <BreadcrumbList className={'text-xl font-medium '}>
          
//           {breadcrumbs.map((crumb, index) => {
//             const isLast = index === breadcrumbs.length - 1;
            
//             return (
//               <React.Fragment key={crumb.href}>
//                 <BreadcrumbItem>
//                   {isLast ? (
//                     // Last item is just text
//                     <BreadcrumbPage>{crumb.name}</BreadcrumbPage>
//                   ) : (
//                     // Any other item is a link
//                     <BreadcrumbLink asChild>
//                       <Link href={crumb.href}>{crumb.name}</Link>
//                     </BreadcrumbLink>
//                   )}
//                 </BreadcrumbItem>

//                 {!isLast && (
//                   <BreadcrumbSeparator>
//                     <SlashIcon />
//                   </BreadcrumbSeparator>
//                 )}
//               </React.Fragment>
//             )
//           })}

//         </BreadcrumbList>
//       </Breadcrumb>
      
//     </div>
    
//     <div className='flex gap-12'>
//       <Image src='/sortedd_logo.svg' width={'120'} height={'150'} alt='Sortedd logo'></Image>
//     <UserButton />
//     </div>
//     </div>
//   )
// }

// export default DashboardHeader

//---responsive version------------------

'use client'
import { UserButton } from '@clerk/nextjs'
import React from 'react'
import Link from "next/link"
import { SlashIcon, Menu, X } from "lucide-react"
import { usePathname } from 'next/navigation'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import Image from 'next/image'
import { useState } from 'react'

// Helper function to capitalize
function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function DashboardHeader() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const breadcrumbs = [];

  if (segments[0] === 'dashboard') {
    breadcrumbs.push({ name: 'Dashboard', href: '/dashboard' });
  } else if (segments[0] === 'course' && segments[1]) {
    const courseId = segments[1];
    const studyType = segments[2];

    breadcrumbs.push({ name: 'Dashboard', href: '/dashboard' });
    breadcrumbs.push({ name: 'Course', href: `/course/${courseId}` });

    if (studyType) {
      breadcrumbs.push({ name: capitalize(studyType), href: `/course/${courseId}/${studyType}` });
    }
  } else {
    let href = '';
    segments.forEach(segment => {
      href += `/${segment}`;
      breadcrumbs.push({ name: capitalize(segment), href });
    });
  }

  return (
    <>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Header Container */}
      <div className='flex justify-between items-center p-4 lg:pl-12 lg:pt-4 lg:pb-4 lg:pr-12 lg:mt-8 lg:ml-24 lg:mr-16'>
        
        {/* Breadcrumb - Hidden on mobile, visible on desktop */}
        <div className='hidden lg:block flex-1'>
          <Breadcrumb>
            <BreadcrumbList className='text-xl font-medium'>
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                
                return (
                  <React.Fragment key={crumb.href}>
                    <BreadcrumbItem>
                      {isLast ? (
                        <BreadcrumbPage className='text-gray-900'>{crumb.name}</BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink asChild>
                          <Link 
                            href={crumb.href}
                            className='text-gray-600 hover:text-gray-900 transition-colors'
                          >
                            {crumb.name}
                          </Link>
                        </BreadcrumbLink>
                      )}
                    </BreadcrumbItem>

                    {!isLast && (
                      <BreadcrumbSeparator>
                        <SlashIcon className='w-4 h-4 text-gray-400' />
                      </BreadcrumbSeparator>
                    )}
                  </React.Fragment>
                )
              })}
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Mobile Breadcrumb - Simplified for mobile */}
        <div className='lg:hidden flex-1'>
          <Breadcrumb>
            <BreadcrumbList className='text-base font-medium'>
              {breadcrumbs.length > 0 && (
                <>
                  {breadcrumbs.length > 1 ? (
                    // Show first and last items on mobile with ellipsis
                    <>
                      <BreadcrumbItem>
                        <BreadcrumbLink asChild>
                          <Link href={breadcrumbs[0].href} className='text-gray-600'>
                            {breadcrumbs[0].name}
                          </Link>
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                      
                      <BreadcrumbSeparator>
                        <SlashIcon className='w-3 h-3 text-gray-400' />
                      </BreadcrumbSeparator>

                      <BreadcrumbItem>
                        <BreadcrumbPage className='text-gray-900 text-sm'>
                          {breadcrumbs[breadcrumbs.length - 1].name}
                        </BreadcrumbPage>
                      </BreadcrumbItem>
                    </>
                  ) : (
                    // Only one item
                    <BreadcrumbItem>
                      <BreadcrumbPage className='text-gray-900'>
                        {breadcrumbs[0].name}
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  )}
                </>
              )}
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Right Section - Logo and User Button */}
        <div className='flex items-center gap-4 lg:gap-12'>
          
          {/* Mobile Menu Button */}
          <button 
            className='lg:hidden p-2 rounded-lg border border-gray-300 hover:border-[#BCE94C] transition-colors'
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className='w-5 h-5 text-gray-700' />
            ) : (
              <Menu className='w-5 h-5 text-gray-700' />
            )}
          </button>

          {/* Logo - Hidden on mobile, visible on desktop */}
          <div className='hidden lg:block'>
            <Image 
              src='/sortedd_logo.svg' 
              width={120} 
              height={40} 
              alt='Sortedd logo'
              className='object-contain'
            />
          </div>

          {/* Mobile Logo - Smaller version */}
          <div className='lg:hidden'>
            <Image 
              src='/sortedd_logo.svg' 
              width={80} 
              height={30} 
              alt='Sortedd logo'
              className='object-contain'
            />
          </div>

          <div className='hidden lg:block'>
            <UserButton />
          </div>

          {/* Mobile User Button - Smaller */}
          <div className='lg:hidden scale-90'>
            <UserButton />
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-50 lg:hidden transform transition-transform duration-300 ease-in-out">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <Image 
                src='/sortedd_logo.svg' 
                width={100} 
                height={35} 
                alt='Sortedd logo'
                className='object-contain'
              />
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>
            
            {/* Full Breadcrumb in Mobile Menu */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                Navigation
              </h3>
              {breadcrumbs.map((crumb, index) => (
                <div key={crumb.href} className="flex items-center gap-2">
                  <div className={`w-1 h-4 rounded-full ${
                    index === breadcrumbs.length - 1 ? 'bg-[#BCE94C]' : 'bg-gray-300'
                  }`} />
                  <Link
                    href={crumb.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block py-2 text-sm transition-colors ${
                      index === breadcrumbs.length - 1 
                        ? 'text-gray-900 font-semibold' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {crumb.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <UserButton />
              <span className="text-sm text-gray-700">Account</span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default DashboardHeader