import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

function MaterialCardItem({item,studyTypeContent}) {
  return (
    <div className={`border shadow-md rounded-lg p-4 flex flex-col items-center mt-4 cursor-pointer 
    ${studyTypeContent?.[item.type]?.length==null&&'grayscale'}`}>
        {studyTypeContent?.[item.type]?.length==null?<h2 className='p-1 px-2 bg-gray-500 text-white rounded-full text-[10px] mb-2 border-gray-250 border-2 '>Generate</h2>
        :<h2 className='p-1 px-2 bg-green-500 text-white rounded-full text-[10px] mb-2 border-gray-250 border-2 '>Ready</h2>}
         <Image src={item.icon} alt={item.name} width={50} height={50} ></Image>
          <h2 className='font-mono mt-2'>{item.name}</h2>
          <p className='text-gray-400 text-sm text-center mt-1'>{item.desc}</p>

          {studyTypeContent?.[item.type]?.length==null?<Button  variant='outline' className={'mt-3 w-full'}>Genearte</Button> 
          :<Button  variant='outline' className={'mt-3 w-full'}>View</Button>}
    </div>
  )
}

export default MaterialCardItem