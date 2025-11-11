// 'use client'
// import React, { useState } from 'react'
// import { CourseCountContext } from '../_context/CourseCountContext'
// import { SidebarDemo } from '../Utils/newsidebar'
// import { cn } from '@/lib/utils';



// function DashboardLayout({ children }) {

//   const [totalCourse, setTotalCourse] = useState(0);

//   return (
//     <CourseCountContext.Provider value={{ totalCourse, setTotalCourse }}>

     
//       <div className="relative w-screen h-screen overflow-hidden bg-black pt-2">
//         <div className="relative z-10 flex w-full h-full">

//           <SidebarDemo />
//           <div className="flex-1 overflow-y-auto p-10 bg-white rounded-tl-4xl border-2 border-[#BCE94C]">
//             {children}
//           </div>

//         </div>

//       </div>

//     </CourseCountContext.Provider>
//   )
// }

// export default DashboardLayout

///-------------------------------------

'use client'
import React, { useState } from 'react'
import { CourseCountContext } from '../_context/CourseCountContext'
import { SidebarDemo } from '../Utils/newsidebar'
import { cn } from '@/lib/utils'; // This is needed for the background styles
import { useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import axios from 'axios'



function DashboardLayout({ children }) {

  const [totalCourse, setTotalCourse] = useState(0);
   const {user}=useUser();
  useEffect(() => {
  if (!user) return;
  fetchCourseCount();
}, [user]);

const fetchCourseCount = async () => {
  try {
    const result = await axios.post('/api/courses', {
      createdBy: user?.primaryEmailAddress?.emailAddress
    });
    setTotalCourse(result.data.result?.length ?? 0);
    console.log("TC",totalCourse);
  } catch (e) {
    console.log(e);
  }
};


  return (
    <CourseCountContext.Provider value={{ totalCourse, setTotalCourse }}>
      <div className="relative w-screen h-screen overflow-hidden bg-black pt-2">
        <div className="relative z-10 flex w-full h-full">

          <SidebarDemo />
          
          
          {/* MODIFIED CHILDREN CONTAINER:
            1. Added 'relative' to make it a positioning context.
            2. Kept all your original styles (flex-1, p-10, bg-white, etc.).
          */}
          <div className="relative flex-1 overflow-y-auto p-10 bg-white rounded-tl-4xl border-2 border-[#BCE94C]">
            
            {/* NEW: Dotted background layer from DotBackgroundDemo.
              - It's 'absolute inset-0' to fill this container.
              - Added 'rounded-tl-4xl' to match the container's shape.
            */}
            <div
              className={cn(
                "absolute inset-0",
                "rounded-tl-4xl", // Match parent rounding
                "[background-size:20px_20px]",
                "[background-image:radial-gradient(#d4d4d4_1px,transparent_1px)]",
                "dark:[background-image:radial-gradient(#404040_1px,transparent_1px)]"
              )} 
            />

            {/* NEW: Fade mask layer from DotBackgroundDemo.
              - Also 'absolute inset-0'.
              - Added 'rounded-tl-4xl' to match.
            */}
            <div
              className={cn(
                "pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black",
                "rounded-tl-4xl" // Match parent rounding
              )}
            />

            {/* NEW: Content wrapper.
              - 'relative z-20' ensures your {children} content 
                appears ON TOP of the background layers.
            */}
            <div className="relative z-20">
              {children}
            </div>

          </div>

        </div>
      </div>
    </CourseCountContext.Provider>
  )
}

export default DashboardLayout

