import React from 'react'
import Image from 'next/image'
import { Progress } from '@/components/ui/progress'

function CourseIntroCard({course}) {
  return (
    <div className='flex gap-5 items-center p-10 border shadow-md rounded-lg '>
        <Image src={'/knowledge.png'} alt='others' width={70} height={70} className='mt-4'/>
        <div>
            <div className='flex justify-between items-center mb-4 '>
                <h2 className='font-semibold text-2xl'>{course?.courseLayout.course_summary.title}</h2>
                <p className='text-xs text-gray-600'>Estimated time: {course?.courseLayout.course_summary.estimated_total_time}</p>
            </div>
            <p className='text-m text-gray-600'>{course?.courseLayout.course_summary.description}</p>
            <Progress className={'mt-4'}></Progress>
            <h2 className='mt-4 text-sm text-primary'>Total Chapter: {course?.courseLayout.chapters.length}</h2>
            
            
        </div>
        
    </div>
  )
}

export default CourseIntroCard