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

'use client' // Must be a client component to read the URL

import { UserButton } from '@clerk/nextjs'
import React from 'react'
import Link from "next/link"
import { SlashIcon } from "lucide-react"
import { usePathname } from 'next/navigation' // Import the hook
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import Image from 'next/image'

// Helper function to capitalize
function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function DashboardHeader() {
  const pathname = usePathname(); // e.g., "/course/5ecedb05.../quiz"
  const segments = pathname.split('/').filter(Boolean); // e.g., ["course", "5ecedb05...", "quiz"]

  // We will build a new, clean breadcrumb list
  const breadcrumbs = [];

  if (segments[0] === 'dashboard') {
    // Case 1: We are on the dashboard
    breadcrumbs.push({ name: 'Dashboard', href: '/dashboard' });

  } else if (segments[0] === 'course' && segments[1]) {
    // Case 2: We are inside a course
    const courseId = segments[1];
    const studyType = segments[2]; // e.g., "quiz", "notes", or undefined

    // Add "Dashboard" as the root link
    breadcrumbs.push({ name: 'Dashboard', href: '/dashboard' });
    
    // Add "Course" which links back to the course root
    breadcrumbs.push({ name: 'Course', href: `/course/${courseId}` });

    if (studyType) {
      // If we are in a sub-page (quiz, notes), add it
      breadcrumbs.push({ name: capitalize(studyType), href: `/course/${courseId}/${studyType}` });
    }
  } else {
    // Fallback for any other page (e.g., /profile)
    // This just shows the segments as-is
    let href = '';
    segments.forEach(segment => {
      href += `/${segment}`;
      breadcrumbs.push({ name: capitalize(segment), href });
    });
  }

  return (
    <div className='flex justify-between pl-12 pt-4 pb-4 pr-12 mt-8 ml-24 mr-16 items-center'>
      <div className=' '>
      <Breadcrumb >
        <BreadcrumbList className={'text-xl font-medium '}>
          
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            
            return (
              <React.Fragment key={crumb.href}>
                <BreadcrumbItem>
                  {isLast ? (
                    // Last item is just text
                    <BreadcrumbPage>{crumb.name}</BreadcrumbPage>
                  ) : (
                    // Any other item is a link
                    <BreadcrumbLink asChild>
                      <Link href={crumb.href}>{crumb.name}</Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>

                {!isLast && (
                  <BreadcrumbSeparator>
                    <SlashIcon />
                  </BreadcrumbSeparator>
                )}
              </React.Fragment>
            )
          })}

        </BreadcrumbList>
      </Breadcrumb>
      
    </div>
    
    <div className='flex gap-12'>
      <Image src='/sortedd_logo.svg' width={'120'} height={'150'} alt='Sortedd logo'></Image>
    <UserButton />
    </div>
    </div>
  )
}

export default DashboardHeader

