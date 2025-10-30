import React, { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button';


function SelectOption({selectedStudyType}) {

    const Options=[
        {
            name:'Exam',
            icon:'/exam_1.png'
        },
        {
            name:'Job Interview',
            icon:'/job.png'
        },
        {
            name:'Practice',
            icon:'/practice.png'
        },
        {
            name:'Coding Prep',
            icon:'/code.png'
        },
        {
            name:'Others',
            icon:'/knowledge.png'
        },
    ]

    const [selectedOption,setSelectedOption]=useState();

  return (
    <div>
        <h2 className='text-center text-lg mb-2'>Select category of your learning material</h2>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-4'>
            {Options.map((option,index)=>(
            <div key={index} className={`p-4 flex flex-col justify-center items-center rounded-xl border hover:border-primary cursor-pointer ${option?.name==selectedOption&&'border-primary'} `} onClick={() => {setSelectedOption(option.name);selectedStudyType(option.name)}} >
                <Image src={option.icon} alt={option.name} width={50} height={50}></Image>                
                <h2 className='text-sm'>{option.name}</h2>
            </div>
        ))}
        </div>
       
    </div>
  )
}

export default SelectOption