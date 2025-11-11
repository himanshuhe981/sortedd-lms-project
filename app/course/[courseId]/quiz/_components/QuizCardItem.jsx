//-----------------my version working decent----------------------

// import React, { useState } from 'react'

// function QuizCardItem({quiz,userSelectedOption}) {

//     const [selectedOption,setSelectedOption]=useState();

//   return quiz&&(
//     <div className='mt-10 p-4'>
//         <h2 className='font-medium text-2xl text-center text-primary'>{quiz?.question}</h2>
//         <div className='grid grid-cols-2 gap-5 mt-6'>
//             {quiz?.options.map((option,index)=>(
//                 <h2
//                 onClick={()=>{setSelectedOption(option);
//                     userSelectedOption(option)
//                 }}
//                 key={index}
//                 variant="outline"
//                 className={`w-full border rounded-full p-4 text-center text-lg hover:bg-gray-200 ${selectedOption==option&& 'bg-primary text-white hover:bg-primary'}`}>{option}</h2>
//             ))}
//         </div>
//     </div>
//   )
// }

// export default QuizCardItem

//-------------------chat gpt version------------------------------

// import React, { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// function QuizCardItem({ quiz, userSelectedOption, lastAnswerCorrect }) {
//   const [selectedOption, setSelectedOption] = useState(null);
//   const [locked, setLocked] = useState(false);

//   useEffect(() => {
//     setSelectedOption(null);
//     setLocked(false);
//   }, [quiz?.question]);

//   if (!quiz) return null;

//   const onChoose = (option) => {
//     if (locked) return;
//     setSelectedOption(option);
//     setLocked(true);
//     userSelectedOption(option);
//   };

//   const renderOptionClass = (option) => {
//     if (!locked) {
//       return "bg-gradient-to-r from-indigo-50 to-white hover:from-indigo-100 hover:shadow-md";
//     }
//     if (option === quiz.answer) return "bg-green-500 text-white shadow-lg";
//     if (option === selectedOption && option !== quiz.answer)
//       return "bg-red-500 text-white shadow-lg";
//     return "bg-gray-100 opacity-80";
//   };

//   return (
//     <AnimatePresence mode="wait">
//       <motion.div
//         key={quiz.question}
//         initial={{ opacity: 0, y: 25 }}
//         animate={{ opacity: 1, y: 0 }}
//         exit={{ opacity: 0, y: -25 }}
//         transition={{ duration: 0.4 }}
//         className="mt-8 p-8 rounded-3xl shadow-xl bg-white border border-gray-100"
//       >
//         <h2 className="font-semibold text-2xl text-center text-indigo-700 mb-6">
//           {quiz.question}
//         </h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//           {quiz.options?.map((option, idx) => (
//             <motion.button
//               key={idx}
//               onClick={() => onChoose(option)}
//               disabled={locked}
//               whileHover={{ scale: locked ? 1 : 1.02 }}
//               whileTap={{ scale: 0.97 }}
//               className={`w-full text-left px-5 py-4 rounded-2xl border transition-all duration-200 font-medium ${renderOptionClass(
//                 option
//               )}`}
//             >
//               {option}
//             </motion.button>
//           ))}
//         </div>
//       </motion.div>
//     </AnimatePresence>
//   );
// }

// export default QuizCardItem;


//-----------------------------
// 'use client';
// import { motion } from 'framer-motion';
// import React, { useState, useEffect } from 'react';

// function QuizCardItem({ quiz, userSelectedOption, lastAnswerCorrect }) {
//   const [selectedOption, setSelectedOption] = useState(null);
//   const [shake, setShake] = useState(false);
//   const [showCorrect, setShowCorrect] = useState(false);

//   useEffect(() => {
//     if (lastAnswerCorrect === false) {
//       setShake(true);
//       setShowCorrect(true);
//       setTimeout(() => setShake(false), 600);
//     }
//     if (lastAnswerCorrect === true) {
//       setShowCorrect(false);
//     }
//   }, [lastAnswerCorrect]);

//   if (!quiz) return null;

//   return (
//     <div className="relative flex justify-center items-center w-full">
//       {/* 🌀 Animated background with floating question marks */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {[...Array(12)].map((_, i) => (
//           <motion.span
//             key={i}
//             className="absolute text-indigo-100 text-4xl select-none"
//             style={{
//               top: `${Math.random() * 90}%`,
//               left: `${Math.random() * 90}%`,
//               fontSize: `${Math.random() * 40 + 20}px`,
//               opacity: 0.4 + Math.random() * 0.5,
//             }}
//             animate={{
//               scale: [1, 1.3, 1],
//               opacity: [0.5, 0.9, 0.5],
//               rotate: [0, 10, -10, 0],
//             }}
//             transition={{
//               duration: 6 + Math.random() * 3,
//               repeat: Infinity,
//               ease: 'easeInOut',
//             }}
//           >
//             ?
//           </motion.span>
//         ))}
//       </div>

//       {/* 🧭 Main quiz card */}
//       <motion.div
//         key={quiz?.question}
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className={`relative mt-10 p-8 bg-white/90 backdrop-blur-xl shadow-2xl rounded-3xl border border-gray-200 max-w-4xl w-full mx-auto ${
//           shake ? 'animate-[shake_0.3s_ease-in-out_2]' : ''
//         }`}
//       >
//         <h2 className="font-semibold text-2xl text-center mb-8 text-indigo-700">
//           {quiz?.question}
//         </h2>

//         <div className="grid sm:grid-cols-2 gap-5 relative z-10">
//           {quiz?.options.map((option, idx) => {
//             const isSelected = selectedOption === option;
//             const isCorrectAnswer = quiz?.answer === option;
//             const showAsCorrect = showCorrect && isCorrectAnswer;

//             return (
//               <motion.button
//                 key={idx}
//                 onClick={() => {
//                   if (!selectedOption) {
//                     setSelectedOption(option);
//                     userSelectedOption(option);
//                   }
//                 }}
//                 whileHover={{ scale: selectedOption ? 1 : 1.04 }}
//                 whileTap={{ scale: selectedOption ? 1 : 0.97 }}
//                 disabled={!!selectedOption}
//                 className={`p-5 text-lg font-medium rounded-2xl border transition-all duration-300 ${
//                   isSelected
//                     ? lastAnswerCorrect
//                       ? 'bg-green-500 text-white shadow-lg border-green-600'
//                       : 'bg-red-500 text-white shadow-lg border-red-600'
//                     : showAsCorrect
//                     ? 'bg-green-100 text-green-700 border-green-400 shadow-inner'
//                     : 'bg-gradient-to-br from-gray-50 to-gray-100 hover:from-indigo-50 hover:to-indigo-100 border-gray-200 text-gray-800'
//                 }`}
//               >
//                 {option}
//               </motion.button>
//             );
//           })}
//         </div>
//       </motion.div>
//     </div>
//   );
// }

// export default QuizCardItem;

//-------------------------------------

'use client';
import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';

function QuizCardItem({ quiz, userSelectedOption, lastAnswerCorrect }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  // Reset state when question changes
  useEffect(() => {
    setSelectedOption(null);
    setHasAnswered(false);
  }, [quiz?.question]);

  const handleOptionClick = (option) => {
    // Prevent multiple selections
    if (hasAnswered) return;
    
    setSelectedOption(option);
    setHasAnswered(true);
    userSelectedOption(option);
  };

  if (!quiz) {
    return (
      <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-8 border-2 border-gray-200 max-w-4xl w-full mx-auto mt-8">
        <div className="text-center text-gray-500">Loading question...</div>
      </div>
    );
  }

  return (
    <motion.div
      key={quiz?.question}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-8 border-2 border-gray-200 max-w-4xl w-full mx-auto mt-8"
    >
      {/* Question */}
      <div className="text-center mb-10">
        <div className="text-sm text-gray-500 uppercase tracking-widest font-semibold mb-3">
          Question
        </div>
        <h2 className="text-2xl font-medium text-gray-900 leading-relaxed">
          {quiz?.question}
        </h2>
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quiz?.options?.map((option, index) => {
          const isSelected = selectedOption === option;
          const isCorrectAnswer = option === quiz?.answer;
          const showAsCorrect = hasAnswered && isCorrectAnswer;
          const showAsIncorrect = hasAnswered && isSelected && !isCorrectAnswer;

          return (
            <motion.button
              key={index}
              onClick={() => handleOptionClick(option)}
              disabled={hasAnswered}
              whileHover={{ scale: hasAnswered ? 1 : 1.02 }}
              whileTap={{ scale: hasAnswered ? 1 : 0.98 }}
              className={`p-6 text-lg font-medium rounded-2xl border-2 transition-all duration-300 text-left
                ${!hasAnswered 
                  ? 'border-gray-300 text-gray-800 hover:border-[#BCE94C] hover:text-[#BCE94C] hover:bg-gray-50' 
                  : showAsCorrect 
                    ? 'bg-[#BCE94C] text-white border-[#BCE94C] shadow-lg' 
                    : showAsIncorrect
                      ? 'bg-red-500 text-white border-red-500 shadow-lg'
                      : isCorrectAnswer
                        ? 'bg-[#BCE94C] text-white border-[#BCE94C] shadow-lg' // Show correct answer
                        : 'border-gray-200 text-gray-400 bg-gray-100'
                }`}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {showAsCorrect && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-xl"
                  >
                    ✓
                  </motion.span>
                )}
                {showAsIncorrect && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-xl"
                  >
                    ✗
                  </motion.span>
                )}
                {!hasAnswered && isCorrectAnswer && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-xl text-transparent"
                  >
                    •
                  </motion.span>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Result Message */}
      {hasAnswered && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-center mt-6 p-4 rounded-2xl font-semibold ${
            lastAnswerCorrect 
              ? 'bg-[#BCE94C]/20 text-green-800 border border-[#BCE94C]' 
              : 'bg-red-100 text-red-800 border border-red-300'
          }`}
        >
          {lastAnswerCorrect ? (
            <span>🎯 Correct! Well done!</span>
          ) : (
            <span>
              The correct answer is: <strong className="text-green-700">{quiz?.answer}</strong>
            </span>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}

export default QuizCardItem;