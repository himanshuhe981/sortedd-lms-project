'use client'
import React, { useState } from 'react'
import SelectOption from './_components/SelectOption';
import { Button } from '@/components/ui/button';
import TopicInput from './_components/TopicInput';
import { v4 as uuidv4 } from 'uuid';
import { useUser } from '@clerk/nextjs';
import axios from 'axios';
import { Loader } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

function Create() {
  
  const[step,setStep]=useState(0);

  const[formData,setFormData]=useState();
  const[loading,setLoading]=useState(false);

  const router=useRouter();

  const handleUserInput=(fieldName,fieldValue)=>{
    setFormData(prev=>(
      {
        ...prev,
        [fieldName]:fieldValue
      }
      
    ))
    // console.log(formData);
  }

  // used to save user input and generate course layout using Ai

  const {user}=useUser();
  const GenerateCourseOutline=async()=>{
    const courseId =uuidv4()
    setLoading(true);
    const result=await axios.post('/api/generate-course-outline',{
      courseId:courseId,
      ...formData,
      createdBy:user?.primaryEmailAddress.emailAddress
    });
    setLoading(false);

    router.replace('/dashboard');

    //Toast Notification

    toast("Your Course Is Generating, Click on Refresh after Sometime")

    // console.log(result);
    
  }

  return (
    <div className='flex flex-col items-center p-4 md:px-24 lg:px-36 mt-20'>
      <h2 className='font-bold text-4xl text-primary'>Start Building Your Personal Study Material</h2>
      <p className='text-gray-500 text-lg '>Fill details to generate your learning material </p>
      <div className='mt-12'>
        {step==0?<SelectOption selectedStudyType={(value)=>handleUserInput('courseType',value)}/>:
          <TopicInput
          setDifficultyLevel={(value)=>handleUserInput('difficultyLevel',value)}
          setTopic={(value)=>handleUserInput('topic',value)}
          />}
      </div>
       <div className='flex w-full justify-between mt-32'>
            {step!=0?<Button variant="outline" onClick={()=>setStep(step-1)} >Previous</Button>:"."}
            {step==0?<Button onClick={()=>setStep(step+1)} >Next</Button>:
            <Button onClick={GenerateCourseOutline} disabled={loading}>{loading?<Loader className='animate-spin'></Loader>:'Generate'}</Button>}
        </div>
    </div>
  )
}

export default Create