//---------my version -(works fine except for the last step)-----------

// import { Button } from "@/components/ui/button"
// import  React from 'react'


// function StepProgress({stepCount,setStepCount,data}){
//     return (

//         <div className='flex gap-5 items-center'>
//             {stepCount!=0&&<Button variant='outline' size='sm' onClick={()=>setStepCount(stepCount-1)} >Previous</Button>}
//             {data?.map((item,index)=>(
//                 <div key={index} className={`w-full h-2 rounded-full ${index<stepCount?'bg-primary':'bg-gray-200'} `}></div>
//             ))}
//             <Button variant='outline' size='sm' onClick={()=>setStepCount(stepCount+1)} >Next</Button>
//         </div>
        
//     )
// }

// export default StepProgress

// ---------------------- Chatgpt version---------------------------------

// 'use client'
// import React from 'react'
// import { motion } from 'framer-motion'
// import { ChevronLeft, ChevronRight } from 'lucide-react'

// function StepProgress({ stepCount, setStepCount, data }) {
//   const totalSteps = data?.length || 0

//   const handleNext = () => {
//     if (stepCount < totalSteps - 1) setStepCount(stepCount + 1)
//   }

//   const handlePrev = () => {
//     if (stepCount > 0) setStepCount(stepCount - 1)
//   }

//   return (
//     <div className="flex flex-col items-center w-full mt-10 gap-6">
//       {/* Title */}
//       <motion.h2
//         key={stepCount}
//         initial={{ opacity: 0, y: -8 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.3 }}
//         className="text-lg sm:text-xl font-semibold text-gray-800"
//       >
//         Question {stepCount + 1} of {totalSteps}
//       </motion.h2>

//       {/* Step Circles */}
//       <div className="flex items-center justify-center gap-3 sm:gap-5">
//         {data?.map((_, index) => {
//           const isActive = index === stepCount
//           const isCompleted = index < stepCount

//           return (
//             <motion.div
//               key={index}
//               initial={{ scale: 0.8, opacity: 0 }}
//               animate={{
//                 scale: 1,
//                 opacity: 1,
//                 backgroundColor: isCompleted
//                   ? '#4F46E5' // Indigo-600
//                   : isActive
//                   ? '#6366F1' // Indigo-500
//                   : '#E5E7EB', // Gray-200
//               }}
//               transition={{ duration: 0.4, ease: 'easeInOut' }}
//               className={`relative w-5 h-5 sm:w-6 sm:h-6 rounded-full shadow-md flex items-center justify-center`}
//             >
//               {isCompleted && (
//                 <motion.div
//                   className="absolute w-2 h-2 bg-white rounded-full"
//                   initial={{ scale: 0 }}
//                   animate={{ scale: 1 }}
//                   transition={{ duration: 0.2 }}
//                 />
//               )}
//               {isActive && (
//                 <motion.div
//                   className="absolute inset-0 rounded-full border-2 border-indigo-300 animate-pulse"
//                   initial={{ scale: 0.8, opacity: 0 }}
//                   animate={{ scale: 1, opacity: 1 }}
//                 />
//               )}
//             </motion.div>
//           )
//         })}
//       </div>

//       {/* Navigation Buttons */}
//       <div className="flex items-center justify-between w-full max-w-xs mt-6">
//         {/* Previous Button */}
//         <motion.button
//           onClick={handlePrev}
//           disabled={stepCount === 0}
//           whileHover={{ scale: stepCount === 0 ? 1 : 1.1 }}
//           whileTap={{ scale: 0.9 }}
//           className={`rounded-full p-3 transition-all duration-200 ${
//             stepCount === 0
//               ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
//               : 'bg-white text-indigo-600 shadow-md hover:shadow-lg border border-gray-300'
//           }`}
//         >
//           <ChevronLeft size={22} />
//         </motion.button>

//         {/* Motivational Text */}
//         <motion.div
//           key={stepCount}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.3 }}
//           className="text-sm text-gray-600 font-medium text-center"
//         >
//           {stepCount === totalSteps - 1
//             ? "Final question — you’re almost there! 🎯"
//             : stepCount === 0
//             ? "Let's begin the challenge ⚡"
//             : "Keep going — you're doing great 🚀"}
//         </motion.div>

//         {/* Next Button */}
//         <motion.button
//           onClick={handleNext}
//           disabled={stepCount >= totalSteps - 1}
//           whileHover={{ scale: stepCount >= totalSteps - 1 ? 1 : 1.1 }}
//           whileTap={{ scale: 0.9 }}
//           className={`rounded-full p-3 transition-all duration-200 ${
//             stepCount >= totalSteps - 1
//               ? 'bg-green-500 text-white shadow-lg hover:bg-green-600'
//               : 'bg-indigo-500 text-white shadow-md hover:shadow-lg'
//           }`}
//         >
//           <ChevronRight size={22} />
//         </motion.button>
//       </div>
//     </div>
//   )
// }

// export default StepProgress
 //-------------------------

 'use client'
import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Trophy } from 'lucide-react'
import confetti from 'canvas-confetti'

function StepProgress({ stepCount, setStepCount, data }) {
  const totalSteps = data?.length || 0

  const handleNext = () => {
    if (stepCount < totalSteps - 1) {
      setStepCount(stepCount + 1)
    } else {
      // Trigger confetti when quiz finishes 🎉
      launchConfetti()
    }
  }

  const handlePrev = () => {
    if (stepCount > 0) setStepCount(stepCount - 1)
  }

  const launchConfetti = () => {
    const duration = 1.2 * 1000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 70,
        origin: { x: 0 },
        colors: ['#6366F1', '#10B981', '#F59E0B'],
      })
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 70,
        origin: { x: 1 },
        colors: ['#6366F1', '#10B981', '#F59E0B'],
      })

      if (Date.now() < end) requestAnimationFrame(frame)
    }

    frame()
  }

  return (
    <div className="flex flex-col items-center w-full mt-10 gap-6">
      {/* Title */}
      <motion.h2
        key={stepCount}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-lg sm:text-xl font-semibold text-gray-800"
      >
        Question {stepCount + 1} of {totalSteps}
      </motion.h2>

      {/* Step Circles */}
      <div className="flex items-center justify-center gap-3 sm:gap-5">
        {data?.map((_, index) => {
          const isActive = index === stepCount
          const isCompleted = index < stepCount

          return (
            <motion.div
              key={index}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{
                scale: 1,
                opacity: 1,
                backgroundColor: isCompleted
                  ? '#4F46E5'
                  : isActive
                  ? '#6366F1'
                  : '#E5E7EB',
              }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className={`relative w-5 h-5 sm:w-6 sm:h-6 rounded-full shadow-md flex items-center justify-center`}
            >
              {isCompleted && (
                <motion.div
                  className="absolute w-2 h-2 bg-white rounded-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.2 }}
                />
              )}
              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-indigo-300 animate-pulse"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                />
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between w-full max-w-xs mt-6">
        {/* Previous Button */}
        <motion.button
          onClick={handlePrev}
          disabled={stepCount === 0}
          whileHover={{ scale: stepCount === 0 ? 1 : 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`rounded-full p-3 transition-all duration-200 ${
            stepCount === 0
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-white text-indigo-600 shadow-md hover:shadow-lg border border-gray-300'
          }`}
        >
          <ChevronLeft size={22} />
        </motion.button>

        {/* Motivational Text */}
        <motion.div
          key={stepCount}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-sm text-gray-600 font-medium text-center"
        >
          {stepCount === totalSteps - 1
            ? "Final question — you’re almost there! 🎯"
            : stepCount === 0
            ? "Let's begin the challenge ⚡"
            : "Keep going — you're doing great 🚀"}
        </motion.div>

        {/* Next / Finish Button */}
        <AnimatePresence mode="wait">
          <motion.button
            key={stepCount === totalSteps - 1 ? 'finish' : 'next'}
            onClick={handleNext}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className={`rounded-full px-5 py-3 transition-all duration-200 flex items-center justify-center gap-2 ${
              stepCount === totalSteps - 1
                ? 'bg-green-500 text-white shadow-lg hover:bg-green-600'
                : 'bg-indigo-500 text-white shadow-md hover:shadow-lg'
            }`}
          >
            {stepCount === totalSteps - 1 ? (
              <>
                <Trophy size={20} />
                <span className="text-sm font-medium">Finish Quiz</span>
              </>
            ) : (
              <ChevronRight size={22} />
            )}
          </motion.button>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default StepProgress
