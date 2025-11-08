import React from 'react'
import Image from 'next/image'
import { Progress } from '@/components/ui/progress'
import { CometCard } from '@/components/ui/comet-card'

function CourseIntroCard({course}) {
  return (
    <CometCard rotateDepth={5} translateDepth={8} className={''}>
    <div className='flex gap-5 items-start p-10 border shadow-md rounded-4xl  border-black hover:border-[#BCE94C] hover:border-3'>
        <Image src={'/folder.svg'} alt='others' width={70} height={70} className='mr-4'/>
        <div>
            <div className='flex justify-between items-center mb-4 '>
                <h2 className='font-semibold text-3xl'>{course?.courseLayout.course_summary.title}</h2>
                <p className='text-m text-gray-800'>Estimated time: {course?.courseLayout.course_summary.estimated_total_time}</p>
            </div>
            <p className='text-m text-[#7c992e]'>{course?.courseLayout.course_summary.description}</p>
            <Progress className={'mt-4'}></Progress>
            <h2 className='mt-4 text-sm text-[#000000]'>Total Chapter: {course?.courseLayout.chapters.length}</h2>
            
            
        </div>
        
    </div></CometCard>
  )
}

export default CourseIntroCard

