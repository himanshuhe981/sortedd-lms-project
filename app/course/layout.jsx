// import React from 'react'
// import DashboardHeader from '../dashboard/_components/DashboardHeader'

// function CourseViewlayout({children}) {
//   return (
//     <div>
//         <DashboardHeader></DashboardHeader>
//         <div className='mx-10 md:mx-36 lg: mt-10'>
//             {children}
//         </div>
//     </div>
//   )
// }

// export default CourseViewlayout

import React from 'react'
import DashboardHeader from '../dashboard/_components/DashboardHeader'
import { cn } from '@/lib/utils'; // 1. Import cn

function CourseViewlayout({children}) {
  return (
    <div>
        <DashboardHeader></DashboardHeader>

        {/* 2. Modified this container */}
        <div className='relative mx-10 md:mx-36 lg:mt-10 bg-white overflow-hidden'>
          
            {/* 3. Added Dotted background layer */}
            <div
              className={cn(
                "absolute inset-0",
                "[background-size:20px_20px]",
                "[background-image:radial-gradient(#d4d4d4_1px,transparent_1px)]",
                "dark:[background-image:radial-gradient(#404040_1px,transparent_1px)]"
              )} 
            />

            {/* 4. Added Fade mask layer */}
            <div
              className={cn(
                "pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"
              )}
            />

            {/* 5. Added Content wrapper */}
            <div className="relative z-20">
              {children}
            </div>

        </div>
    </div>
  )
}

export default CourseViewlayout