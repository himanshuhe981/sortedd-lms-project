import React from 'react'
import Image from 'next/image'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { RefreshCcw } from 'lucide-react'
import Link from 'next/link'
import { CometCard } from '@/components/ui/comet-card'
import { Spinner } from '@/components/ui/shadcn-io/spinner'

function CourseCardItem({course}) {
  return (
    
    <CometCard rotateDepth={5} translateDepth={8} className={''}>
        <div className='rounded-4xl p-8 border  border-black hover:border-[#BCE94C] hover:border-3'>
            {/* <div className='flex justify-between items-center'>
                <Image src={'/knowledge.png'} alt='course_logo' height={50} width={50}></Image>
                <h2 className='text-[10px] p-1 px-2 rounded-full text-primary'>20-DEC-2024</h2>
            </div> */}
            <h2 className="text-2xl font-semibold mt-3 line-clamp-2">
                {course?.courseLayout?.course_summary?.title}
            </h2>

  <         p className="text-[#3e4a20] mt-4 text-lg line-clamp-4">
                {course?.courseLayout?.course_summary?.description}
            </p>

            <p className="text-m text-black mt-3 mb-4">Estimated Time:
                {course?.courseLayout?.course_summary?.estimated_total_time}
            </p>
            <div className='mt-2'>
                <Progress value={15} ></Progress>
            </div>
            <div className='flex justify-end mt-4 text-sm'>
                {course?.status=='Generating'?
                <h2 className='text-[#577116] flex gap-2 items-center text-lg'>
                    <Spinner className='h-6 w-6'/>
                    Generating</h2>
                :<Link href={'/course/'+course?.courseId}><Button className={'bg-black hover:bg-[#BCE94C] hover:text-black'}>View</Button></Link>
                }
            </div>
        </div></CometCard>
    
  )
}

export default CourseCardItem