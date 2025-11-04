'use client';
import { motion } from 'framer-motion';

function QuizProgress({ stepCount, totalSteps, answered }) {
  return (
    <div className="text-center mt-4 mb-8">
      <h2 className="font-semibold text-gray-700 text-lg mb-4">
        Question {Math.min(stepCount + 1, totalSteps)} of {totalSteps}
      </h2>
      <div className="flex justify-center gap-3">
        {Array.from({ length: totalSteps }).map((_, idx) => {
          const status = answered[idx];
          let color = '#E5E7EB';
          if (status === true) color = '#22C55E';
          if (status === false) color = '#EF4444';
          return (
            <motion.div
              key={idx}
              initial={{ scale: 0.8, opacity: 0.4 }}
              animate={{
                scale: stepCount === idx ? 1.3 : 1,
                opacity: stepCount >= idx ? 1 : 0.3,
                backgroundColor: color,
              }}
              transition={{ type: 'spring', stiffness: 250, damping: 15 }}
              className="w-4 h-4 rounded-full"
            />
          );
        })}
      </div>
    </div>
  );
}

export default QuizProgress;
