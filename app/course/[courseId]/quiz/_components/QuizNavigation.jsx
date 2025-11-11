// 'use client';
// import { motion } from 'framer-motion';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// function QuizNavigation({ stepCount, totalSteps, setStepCount }) {
//   const handleNext = () => {
//     if (stepCount < totalSteps - 1) setStepCount(stepCount + 1);
//   };
//   const handlePrev = () => {
//     if (stepCount > 0) setStepCount(stepCount - 1);
//   };

//   return (
//     <div className="flex justify-center items-center mt-10 gap-6">
//       <motion.button
//         onClick={handlePrev}
//         disabled={stepCount === 0}
//         whileHover={{ scale: 1.05 }}
//         whileTap={{ scale: 0.95 }}
//         className={`p-4 rounded-full border ${
//           stepCount === 0
//             ? 'text-gray-400 border-gray-300 cursor-not-allowed'
//             : 'text-indigo-600 border-indigo-600 hover:bg-indigo-600 hover:text-white transition-all'
//         }`}
//       >
//         <ChevronLeft size={22} />
//       </motion.button>

//       <motion.button
//         onClick={handleNext}
//         disabled={stepCount === totalSteps - 1}
//         whileHover={{ scale: 1.05 }}
//         whileTap={{ scale: 0.95 }}
//         className={`p-4 rounded-full border ${
//           stepCount === totalSteps - 1
//             ? 'text-gray-400 border-gray-300 cursor-not-allowed'
//             : 'text-indigo-600 border-indigo-600 hover:bg-indigo-600 hover:text-white transition-all'
//         }`}
//       >
//         <ChevronRight size={22} />
//       </motion.button>
//     </div>
//   );
// }

// export default QuizNavigation;

//-------------------

'use client';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function QuizNavigation({ stepCount, totalSteps, setStepCount }) {
  const handleNext = () => {
    if (stepCount < totalSteps - 1) setStepCount(stepCount + 1);
  };
  
  const handlePrev = () => {
    if (stepCount > 0) setStepCount(stepCount - 1);
  };

  return (
    <div className="flex justify-center items-center mt-12 gap-6">
      <motion.button
        onClick={handlePrev}
        disabled={stepCount === 0}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`p-4 rounded-full border-2 transition-all duration-300 ${
          stepCount === 0
            ? 'text-gray-400 border-gray-300 cursor-not-allowed'
            : 'text-black border-black hover:border-[#BCE94C] hover:text-[#BCE94C] hover:bg-white'
        }`}
      >
        <ChevronLeft size={22} />
      </motion.button>

      <div className="text-sm text-gray-600 font-medium bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200">
        {stepCount + 1} / {totalSteps}
      </div>

      <motion.button
        onClick={handleNext}
        disabled={stepCount === totalSteps - 1}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`p-4 rounded-full border-2 transition-all duration-300 ${
          stepCount === totalSteps - 1
            ? 'text-gray-400 border-gray-300 cursor-not-allowed'
            : 'text-black border-black hover:border-[#BCE94C] hover:text-[#BCE94C] hover:bg-white'
        }`}
      >
        <ChevronRight size={22} />
      </motion.button>
    </div>
  );
}

export default QuizNavigation;