// 'use client';
// import { motion } from 'framer-motion';

// function QuizProgress({ stepCount, totalSteps, answered }) {
//   return (
//     <div className="text-center mt-4 mb-8">
//       <h2 className="font-semibold text-gray-700 text-lg mb-4">
//         Question {Math.min(stepCount + 1, totalSteps)} of {totalSteps}
//       </h2>
//       <div className="flex justify-center gap-3">
//         {Array.from({ length: totalSteps }).map((_, idx) => {
//           const status = answered[idx];
//           let color = '#E5E7EB';
//           if (status === true) color = '#22C55E';
//           if (status === false) color = '#EF4444';
//           return (
//             <motion.div
//               key={idx}
//               initial={{ scale: 0.8, opacity: 0.4 }}
//               animate={{
//                 scale: stepCount === idx ? 1.3 : 1,
//                 opacity: stepCount >= idx ? 1 : 0.3,
//                 backgroundColor: color,
//               }}
//               transition={{ type: 'spring', stiffness: 250, damping: 15 }}
//               className="w-4 h-4 rounded-full"
//             />
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default QuizProgress;

//--------------------------------------

'use client';
import { motion } from 'framer-motion';

function QuizProgress({ stepCount, totalSteps, answered }) {
  const progress = totalSteps > 0 ? ((stepCount + 1) / totalSteps) * 100 : 0;

  return (
    <div className="max-w-2xl mx-auto mb-12">
      {/* Progress Info */}
      <div className="flex justify-between text-sm text-gray-600 mb-3">
        <span className="font-medium">
          Question {stepCount + 1} of {totalSteps}
        </span>
        <span className="font-medium">
          {Math.round(progress)}% Complete
        </span>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full bg-gray-200/80 rounded-full h-3 backdrop-blur-sm">
        <motion.div 
          className="bg-gradient-to-r from-[#BCE94C] to-[#a8df32] h-3 rounded-full shadow-sm"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />
      </div>

      {/* Question Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {Array.from({ length: totalSteps }).map((_, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`w-3 h-3 rounded-full transition-all ${
              index === stepCount
                ? 'bg-[#BCE94C] scale-125'
                : index < stepCount
                ? answered[index]
                  ? 'bg-green-500'
                  : 'bg-red-500'
                : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default QuizProgress;
