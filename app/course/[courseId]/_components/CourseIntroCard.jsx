// import React from 'react'
// import Image from 'next/image'
// import { Progress } from '@/components/ui/progress'
// import { CometCard } from '@/components/ui/comet-card'

// function CourseIntroCard({course}) {
//   return (
//     <CometCard rotateDepth={5} translateDepth={8} className={''}>
//     <div className='flex gap-5 items-start p-10 border shadow-md rounded-4xl  border-black hover:border-[#BCE94C] hover:border-3'>
//         <Image src={'/folder.svg'} alt='others' width={70} height={70} className='mr-4'/>
//         <div>
//             <div className='flex justify-between items-center mb-4 '>
//                 <h2 className='font-semibold text-3xl'>{course?.courseLayout.course_summary.title}</h2>
//                 <p className='text-m text-gray-800'>Estimated time: {course?.courseLayout.course_summary.estimated_total_time}</p>
//             </div>
//             <p className='text-m text-[#7c992e]'>{course?.courseLayout.course_summary.description}</p>
//             <Progress className={'mt-4'}></Progress>
//             <h2 className='mt-4 text-sm text-[#000000]'>Total Chapter: {course?.courseLayout.chapters.length}</h2>
            
            
//         </div>
        
//     </div></CometCard>
//   )
// }

// export default CourseIntroCard

//-------------------------------------------responsive version------------------------

// import React from 'react'
// import Image from 'next/image'
// import { Progress } from '@/components/ui/progress'
// import { CometCard } from '@/components/ui/comet-card'

// function CourseIntroCard({course}) {
//   return (
//     <CometCard rotateDepth={5} translateDepth={8} className="w-full">
//       <div className='flex flex-col sm:flex-row gap-4 sm:gap-6 items-start p-6 sm:p-8 lg:p-10 border shadow-md rounded-2xl sm:rounded-3xl lg:rounded-4xl border-black hover:border-[#BCE94C] hover:border-2 transition-all duration-300'>
//           <Image 
//             src={'/folder.svg'} 
//             alt='others' 
//             width={60} 
//             height={60} 
//             className='sm:mr-4 w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 flex-shrink-0'
//           />
//           <div className="flex-1 w-full">
//               <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-4 mb-4'>
//                   <h2 className='font-semibold text-xl sm:text-2xl lg:text-3xl line-clamp-2'>
//                       {course?.courseLayout?.course_summary?.title}
//                   </h2>
//                   <p className='text-sm sm:text-base text-gray-800 whitespace-nowrap'>
//                       Estimated time: {course?.courseLayout?.course_summary?.estimated_total_time}
//                   </p>
//               </div>
//               <p className='text-sm sm:text-base text-[#7c992e] line-clamp-3 mb-4'>
//                   {course?.courseLayout?.course_summary?.description}
//               </p>
//               <Progress className='mb-3' />
//               <h2 className='text-sm text-[#000000]'>
//                   Total Chapter: {course?.courseLayout?.chapters?.length || 0}
//               </h2>
//           </div>
//       </div>
//     </CometCard>
//   )
// }

// export default CourseIntroCard

//------------

import React from 'react'
import Image from 'next/image'
import { Progress } from '@/components/ui/progress'
import { CometCard } from '@/components/ui/comet-card'
import { Clock, BookOpen, Target, Rocket } from 'lucide-react'
import { motion } from 'framer-motion'

function CourseIntroCard({ course }) {
  const courseSummary = course?.courseLayout?.course_summary || {}
  const chaptersCount = course?.courseLayout?.chapters?.length || 0
  const estimatedTime = courseSummary?.estimated_total_time || 'Not specified'
  const title = courseSummary?.title || 'Untitled Course'
  const description = courseSummary?.description || 'No description available'
  const progress = course?.progress || 0

  return (
    <CometCard rotateDepth={4} translateDepth={6} className="w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className='relative bg-white rounded-3xl p-8 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300 group hover:shadow-xl'
      >
        {/* Header Section */}
        <div className="flex items-start gap-6 mb-6">
          {/* Icon Container */}
          <div className="p-4 bg-black rounded-2xl group-hover:bg-[#BCE94C] transition-colors duration-300 shrink-0">
            <BookOpen className="w-8 h-8 text-white group-hover:text-black" />
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
              <h2 className='font-bold text-2xl lg:text-3xl text-gray-900 line-clamp-2 leading-tight'>
                {title}
              </h2>
              
              {/* Quick Stats */}
              <div className="flex items-center gap-4 bg-gray-50 rounded-xl p-3 border border-gray-200">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-900">{estimatedTime}</span>
                </div>
                <div className="w-px h-6 bg-gray-300"></div>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-900">{chaptersCount} chapters</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className='text-gray-600 text-lg leading-relaxed line-clamp-3 mb-6'>
              {description}
            </p>

            {/* Progress Section */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Course Progress</span>
                <span className="text-sm font-bold text-gray-900">{progress}%</span>
              </div>
              <Progress 
                value={progress} 
                className="h-3 bg-gray-200 [&>div]:bg-gradient-to-r [&>div]:from-[#BCE94C] [&>div]:to-[#a8df32]"
              />
            </div>
          </div>
        </div>

        {/* Status Indicator */}
        {progress > 0 && progress < 100 && (
          <div className="absolute top-6 right-6">
            <div className="flex items-center gap-2 bg-[#BCE94C] text-black px-3 py-1 rounded-full text-xs font-medium">
              <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
              In Progress
            </div>
          </div>
        )}

        {/* Hover Effect Border */}
        <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-[#BCE94C] transition-all duration-300 pointer-events-none"></div>
      </motion.div>
    </CometCard>
  )
}

export default CourseIntroCard