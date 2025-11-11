// import React, { useState } from 'react'
// import Image from 'next/image'
// import { Button } from '@/components/ui/button';


// function SelectOption({selectedStudyType}) {

//     const Options=[
//         {
//             name:'Exam',
//             icon:'/exam_1.png'
//         },
//         {
//             name:'Job Interview',
//             icon:'/job.png'
//         },
//         {
//             name:'Practice',
//             icon:'/practice.png'
//         },
//         {
//             name:'Coding Prep',
//             icon:'/code.png'
//         },
//         {
//             name:'Others',
//             icon:'/knowledge.png'
//         },
//     ]

//     const [selectedOption,setSelectedOption]=useState();

//   return (
//     <div>
//         <h2 className='text-center text-lg mb-2'>Select category of your learning material</h2>
//         <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-4'>
//             {Options.map((option,index)=>(
//             <div key={index} className={`p-4 flex flex-col justify-center items-center rounded-xl border hover:border-primary cursor-pointer ${option?.name==selectedOption&&'border-primary'} `} onClick={() => {setSelectedOption(option.name);selectedStudyType(option.name)}} >
//                 <Image src={option.icon} alt={option.name} width={50} height={50}></Image>                
//                 <h2 className='text-sm'>{option.name}</h2>
//             </div>
//         ))}
//         </div>
       
//     </div>
//   )
// }

// export default SelectOption

//---------------------

import React, { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button';
import { BookOpen, Briefcase, Code, Target, GraduationCap } from 'lucide-react';

function SelectOption({selectedStudyType}) {

    const Options=[
        {
            name:'Exam',
            icon: GraduationCap,
            description: 'Prepare for academic exams and tests',
            color: 'from-blue-500 to-blue-600'
        },
        {
            name:'Job Interview',
            icon: Briefcase,
            description: 'Get ready for job interviews and careers',
            color: 'from-green-500 to-green-600'
        },
        {
            name:'Practice',
            icon: Target,
            description: 'Practice and reinforce your knowledge',
            color: 'from-purple-500 to-purple-600'
        },
        {
            name:'Coding Prep',
            icon: Code,
            description: 'Prepare for coding interviews and challenges',
            color: 'from-orange-500 to-orange-600'
        },
        {
            name:'Others',
            icon: BookOpen,
            description: 'General learning and knowledge building',
            color: 'from-gray-500 to-gray-600'
        },
    ]

    const [selectedOption,setSelectedOption]=useState();

  return (
    <div className="w-full">
        <h2 className='text-center text-xl font-semibold text-gray-900 mb-2'>What are you preparing for?</h2>
        <p className="text-center text-gray-600 mb-8">Select the category that best matches your learning goals</p>
        
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
            {Options.map((option,index)=>(
            <div 
                key={index} 
                className={`p-6 flex flex-col items-center rounded-2xl border-2 cursor-pointer transition-all duration-300 group ${
                    option?.name===selectedOption 
                    ? 'border-[#BCE94C] bg-[#BCE94C]/10 shadow-lg scale-105' 
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                }`} 
                onClick={() => {
                    setSelectedOption(option.name);
                    selectedStudyType(option.name);
                }}
            >
                {/* Icon Container */}
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${option.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <option.icon className="w-8 h-8 text-white" />
                </div>
                
                {/* Content */}
                <h3 className='text-lg font-semibold text-gray-900 text-center mb-2'>{option.name}</h3>
                <p className='text-gray-600 text-sm text-center leading-relaxed'>{option.description}</p>
                
                {/* Selection Indicator */}
                {option?.name===selectedOption && (
                    <div className="mt-4 w-6 h-6 bg-[#BCE94C] rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                )}
            </div>
        ))}
        </div>

        {/* Helper Text */}
        {selectedOption && (
            <div className="mt-6 text-center">
                <p className="text-sm text-gray-500">
                    Selected: <span className="font-semibold text-[#BCE94C]">{selectedOption}</span>
                </p>
            </div>
        )}
    </div>
  )
}

export default SelectOption