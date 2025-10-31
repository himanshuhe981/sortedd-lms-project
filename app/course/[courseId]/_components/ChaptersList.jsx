import React from 'react'

function ChaptersList({course}) {

    const CHAPTERS=course?.courseLayout?.chapters

  return (
    <div className='mt-4'>
        <h2 className='font-medium text-xl'>Chapters</h2>
        <div className='mt-4'>
            {
                CHAPTERS?.map((chapter,index)=>(
                    <div key={index} className='flex items-center  p-4 rounded-lg shadow-md border mb-2 cursor-pointer' >
                        <h2 className={index==1?'text-8xl text-blue-200 mr-10 ml-4':'text-8xl text-blue-200 mr-4 ml-4'}>{index}</h2>
                        <h2 className='text-8xl text-blue-200 mr-4 ml-4'>|</h2>
                        <div className='p-2'>
                            <h2 className='font-medium text-lg'>{chapter?.title}</h2>
                            <p className='font-light p-2 text-sm text-gray-800'>{chapter.summary}</p>   
                        </div>                    
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default ChaptersList