// 'use client'
// import React, { useState } from 'react'
// import SelectOption from './_components/SelectOption';
// import { Button } from '@/components/ui/button';
// import TopicInput from './_components/TopicInput';
// import { v4 as uuidv4 } from 'uuid';
// import { useUser } from '@clerk/nextjs';
// import axios from 'axios';
// import { Loader } from 'lucide-react';
// import { useRouter } from 'next/navigation';
// import { toast } from 'sonner';

// function Create() {
  
//   const[step,setStep]=useState(0);

//   const[formData,setFormData]=useState();
//   const[loading,setLoading]=useState(false);

//   const router=useRouter();

//   const handleUserInput=(fieldName,fieldValue)=>{
//     setFormData(prev=>(
//       {
//         ...prev,
//         [fieldName]:fieldValue
//       }
      
//     ))
//     // console.log(formData);
//   }

//   // used to save user input and generate course layout using Ai

//   const {user}=useUser();
//   const GenerateCourseOutline=async()=>{
//     const courseId =uuidv4()
//     setLoading(true);
//     const result=await axios.post('/api/generate-course-outline',{
//       courseId:courseId,
//       ...formData,
//       createdBy:user?.primaryEmailAddress.emailAddress
//     });
//     setLoading(false);

//     router.replace('/dashboard');

//     //Toast Notification

//     toast("Your Course Is Generating, Click on Refresh after Sometime")

//     // console.log(result);
    
//   }

//   return (
//     <div className='flex flex-col items-center p-4 md:px-24 lg:px-36 mt-20'>
//       <h2 className='font-bold text-4xl text-primary'>Start Building Your Personal Study Material</h2>
//       <p className='text-gray-500 text-lg '>Fill details to generate your learning material </p>
//       <div className='mt-12'>
//         {step==0?<SelectOption selectedStudyType={(value)=>handleUserInput('courseType',value)}/>:
//           <TopicInput
//           setDifficultyLevel={(value)=>handleUserInput('difficultyLevel',value)}
//           setTopic={(value)=>handleUserInput('topic',value)}
//           />}
//       </div>
//        <div className='flex w-full justify-between mt-32'>
//             {step!=0?<Button variant="outline" onClick={()=>setStep(step-1)} >Previous</Button>:"."}
//             {step==0?<Button onClick={()=>setStep(step+1)} >Next</Button>:
//             <Button onClick={GenerateCourseOutline} disabled={loading}>{loading?<Loader className='animate-spin'></Loader>:'Generate'}</Button>}
//         </div>
//     </div>
//   )
// }

// export default Create

//--------------------

'use client'
import React, { useState } from 'react'
import SelectOption from './_components/SelectOption';
import { Button } from '@/components/ui/button';
import TopicInput from './_components/TopicInput';
import { v4 as uuidv4 } from 'uuid';
import { useUser } from '@clerk/nextjs';
import axios from 'axios';
import { Loader, ArrowLeft, ArrowRight, Rocket } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import Link from 'next/link';

function Create() {
  
  const[step,setStep]=useState(0);
  const[formData,setFormData]=useState({});
  const[loading,setLoading]=useState(false);
  const router=useRouter();
  const {user}=useUser();

  const handleUserInput=(fieldName,fieldValue)=>{
    setFormData(prev=>({
      ...prev,
      [fieldName]:fieldValue
    }))
  }

  const GenerateCourseOutline=async()=>{
    if(!formData?.topic || !formData?.difficultyLevel) {
      toast.error("Please fill in all fields");
      return;
    }

    const courseId =uuidv4()
    setLoading(true);
    try {
      await axios.post('/api/generate-course-outline',{
        courseId:courseId,
        ...formData,
        createdBy:user?.primaryEmailAddress.emailAddress
      });
      
      toast.success("Your Course Is Generating! Click Refresh after a few moments");
      router.replace('/dashboard');
    } catch (error) {
      toast.error("Failed to generate course. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const canProceed = step === 0 ? formData?.courseType : formData?.topic && formData?.difficultyLevel;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white">
      {/* Dot Background */}
      <div className={cn(
        "absolute inset-0",
        "[background-size:20px_20px]",
        "[background-image:radial-gradient(#d4d4d4_1px,transparent_1px)]",
        "dark:[background-image:radial-gradient(#404040_1px,transparent_1px)]"
      )} />
      
      {/* Fade Mask */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center p-6 md:px-8 lg:px-12 pt-12 md:pt-20">
        
        {/* Header */}
        <div className="text-center max-w-3xl mb-8 md:mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-black rounded-2xl">
              <Rocket className="w-6 h-6 text-[#BCE94C]" />
            </div>
            <h2 className='font-bold text-3xl md:text-4xl lg:text-5xl text-gray-900'>
              Build Your Study Material
            </h2>
          </div>
          <p className='text-gray-600 text-lg md:text-xl mt-4'>
            Create personalized learning content in just a few steps
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[0, 1].map((index) => (
            <div key={index} className="flex items-center">
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-medium transition-all ${
                step >= index 
                  ? 'bg-[#BCE94C] border-[#BCE94C] text-black' 
                  : 'border-gray-300 text-gray-400'
              }`}>
                {index + 1}
              </div>
              {index < 1 && (
                <div className={`w-12 h-0.5 mx-2 ${
                  step > index ? 'bg-[#BCE94C]' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Form Content */}
        <div className="w-full max-w-2xl bg-white/80 backdrop-blur-sm rounded-3xl border-2 border-gray-200 p-6 md:p-8 shadow-lg">
          {step === 0 ? (
            <SelectOption selectedStudyType={(value)=>handleUserInput('courseType',value)} />
          ) : (
            <TopicInput
              setDifficultyLevel={(value)=>handleUserInput('difficultyLevel',value)}
              setTopic={(value)=>handleUserInput('topic',value)}
            />
          )}
        </div>

        {/* Navigation */}
        <div className='flex w-full max-w-2xl justify-between items-center mt-12'>
          <div className="flex-1">
            {step !== 0 && (
              <Button 
                variant="outline" 
                onClick={()=>setStep(step-1)}
                className="border-2 border-black text-black hover:border-[#BCE94C] hover:text-[#BCE94C] px-6 py-3"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
            )}
          </div>

          <div className="flex-1 flex justify-end ">
            {step === 0 ? (
              <div className='flex w-full max-w-2xl justify-end gap-4 items-center mt-12'>
                <Link href={'../dashboard'}><Button 
                variant="outline" 
                
                className="border-2 border-black text-black hover:border-[#BCE94C] hover:text-[#BCE94C] "
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                
              </Button></Link>
              <Button 
                onClick={()=>setStep(step+1)}
                disabled={!canProceed}
                className="bg-black hover:bg-[#BCE94C] hover:text-black text-white px-8 py-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              </div>
            ) : (
              <Button 
                onClick={GenerateCourseOutline} 
                disabled={loading || !canProceed}
                className="bg-black hover:bg-[#BCE94C] hover:text-black text-white px-8 py-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader className='w-4 h-4 mr-2 animate-spin' />
                    Generating...
                  </>
                ) : (
                  <>
                    Generate Course
                    <Rocket className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Step Indicator */}
        <div className="mt-8 text-center text-sm text-gray-500">
          Step {step + 1} of 2
        </div>
      </div>
    </div>
  )
}

export default Create