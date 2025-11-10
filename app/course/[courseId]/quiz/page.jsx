//---------------------------my version (option correct and incorrect logic not working good)------------------------------

// 'use client'
// import axios from 'axios';
// import React, { useEffect, useState } from 'react';
// import { useParams } from 'next/navigation';
// import StepProgress from '../_components/StepProgress';
// import QuizCardItem from './_components/QuizCardItem';

// function Quiz() {

//     const {courseId}=useParams();
//     const [quizData,setQuizData]=useState();
//     const [stepCount,setStepCount]=useState(0);
//     const [quiz,setQuiz]=useState([]);
//     const [correctAnswer,setCorrectAnswer]=useState(null);

//     useEffect(()=>{
//         GetQuiz();
//     },[]);

//     const GetQuiz=async()=>{
        
//         const result=await axios.post('/api/study-type',{
//             courseId:courseId,
//             studyType:'Quiz'


//         });
        
//         setQuizData(result.data);
//         // console.log(result);
//         setQuiz(result.data?.content?.questions)


        
//     }

//     const checkAnswer=(userAnswer,currentQuestion)=>{

//         if(userAnswer==currentQuestion?.answer){
//             setCorrectAnswer(true);
//             return ;
//         }
//         setCorrectAnswer(false);

//     }

//   return (
//     <div>
//         <h4 className='font-medium text-gray-600 text-m t mt-4 '>{quizData?.content?.quizTitle}</h4>
//         <StepProgress data={quiz} stepCount={stepCount} setStepCount={(value)=>setStepCount(value)} ></StepProgress>
//         <div>
//             {/* {quiz&&quiz.map((item,index)=>( */}
//                 <QuizCardItem quiz={quiz[stepCount]} userSelectedOption={(v)=>checkAnswer(v,quiz[stepCount])} ></QuizCardItem>
//             {/* ))} */}
//         </div>
//         {correctAnswer==true&& <div>
//             <h2>Incorrect</h2>
//         </div>}
//         {correctAnswer==false&& <div>
//             <h2>Correct</h2>
//         </div>}

//     </div>
//   )
// }

// export default Quiz


//---------------------------Chat gpt version-----------------------------------

// "use client";
// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import StepProgress from "../_components/StepProgress";
// import QuizCardItem from "./_components/QuizCardItem";
// import confetti from "canvas-confetti";

// function Quiz() {
//   const { courseId } = useParams();
//   const [quizData, setQuizData] = useState(null);
//   const [quiz, setQuiz] = useState([]);
//   const [stepCount, setStepCount] = useState(0);
//   const [score, setScore] = useState(0);
//   const [lastAnswerCorrect, setLastAnswerCorrect] = useState(null);
//   const [isFinished, setIsFinished] = useState(false);

//   useEffect(() => {
//     GetQuiz();
//   }, []);

//   const GetQuiz = async () => {
//     try {
//       const result = await axios.post("/api/study-type", {
//         courseId,
//         studyType: "Quiz",
//       });
//       const payload = result?.data;
//       setQuizData(payload);
//       let content = payload?.content;
//       if (typeof content === "string") {
//         try {
//           content = JSON.parse(content);
//         } catch (err) {}
//       }
//       setQuiz(content?.questions || []);
//       setStepCount(0);
//       setScore(0);
//       setIsFinished(false);
//       setLastAnswerCorrect(null);
//     } catch (err) {
//       console.error("Failed to fetch quiz:", err);
//     }
//   };

//   const handleUserAnswer = (userAnswer, currentQuestion) => {
//     const correct =
//       String(userAnswer).trim() === String(currentQuestion?.answer).trim();
//     setLastAnswerCorrect(correct);

//     if (correct) {
//       setScore((s) => s + 1);
//       confetti({
//         particleCount: 80,
//         spread: 70,
//         origin: { y: 0.7 },
//       });
//     }

//     // Auto advance after a brief moment
//     setTimeout(() => {
//       if (stepCount < quiz.length - 1) {
//         setStepCount((prev) => prev + 1);
//         setLastAnswerCorrect(null);
//       } else {
//         setIsFinished(true);
//       }
//     }, 1200);
//   };

//   if (isFinished) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen text-center space-y-6">
//         <h1 className="text-3xl font-bold text-indigo-600">
//           🎉 Quiz Complete!
//         </h1>
//         <p className="text-lg text-gray-700">
//           You scored <span className="font-semibold">{score}</span> out of{" "}
//           {quiz.length}.
//         </p>
//         <button
//           onClick={GetQuiz}
//           className="mt-4 px-6 py-3 bg-indigo-600 text-white rounded-full shadow-md hover:bg-indigo-700 transition-all duration-200"
//         >
//           Restart Quiz
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-4xl mx-auto px-4 py-10">
//       <h4 className="font-semibold text-xl text-center text-gray-700 mb-6">
//         {quizData?.content?.quizTitle || "Quiz Challenge"}
//       </h4>

//       <StepProgress
//         data={quiz}
//         stepCount={stepCount}
//         setStepCount={(value) => {
//           const v = Math.max(0, Math.min(value, quiz.length - 1));
//           setStepCount(v);
//           setLastAnswerCorrect(null);
//         }}
//       />

//       <QuizCardItem
//         quiz={quiz[stepCount]}
//         userSelectedOption={(v) => handleUserAnswer(v, quiz[stepCount])}
//         lastAnswerCorrect={lastAnswerCorrect}
//       />

//       <div className="mt-6 text-center">
//         {lastAnswerCorrect === true && (
//           <p className="text-green-600 font-medium animate-pulse">
//             Correct! 🎯 Great job!
//           </p>
//         )}
//         {lastAnswerCorrect === false && (
//           <p className="text-red-500 font-medium">
//             Oops! The correct answer was{" "}
//             <span className="font-semibold">{quiz[stepCount]?.answer}</span>.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Quiz;

//-------------------------------

'use client';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import QuizCardItem from './_components/QuizCardItem';
import QuizProgress from './_components/QuizProgress';
import QuizNavigation from './_components/QuizNavigation';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';


function Quiz() {
  const { courseId } = useParams();
  const [quizData, setQuizData] = useState();
  const [quiz, setQuiz] = useState([]);
  const [stepCount, setStepCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answered, setAnswered] = useState([]); // store correctness per question
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    GetQuiz();
  }, []);

  const GetQuiz = async () => {
    const result = await axios.post('/api/study-type', {
      courseId:courseId,
      studyType: 'Quiz',
    });
    setQuizData(result.data);
    setQuiz(result.data?.content?.questions || []);
  };

  const handleAnswer = (userAnswer, currentQuestion) => {
    const isCorrect = userAnswer === currentQuestion?.answer;

    // store answer result
    setAnswered((prev) => {
      const updated = [...prev];
      updated[stepCount] = isCorrect;
      return updated;
    });

    // trigger confetti or shake animation
    if (isCorrect) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#4F46E5', '#A78BFA', '#34D399'],
      });
      setCorrectCount((prev) => prev + 1);
    }

    // move to next question automatically
    setTimeout(() => {
      if (stepCount < quiz.length - 1) {
        setStepCount(stepCount + 1);
      } else {
        setIsFinished(true);
      }
    }, 1200);
  };

  const handleRestart = () => {
    setStepCount(0);
    setCorrectCount(0);
    setAnswered([]);
    setIsFinished(false);
  };

  const totalSteps = quiz?.length || 0;

  return (
    <div className="p-8 flex flex-col items-center min-h-[90vh] bg-gradient-to-br from-indigo-50 to-white">
      <h2 className="text-center font-bold text-2xl text-gray-700 mb-4">
        {quizData?.content?.quizTitle}
      </h2>

      <QuizProgress stepCount={stepCount} totalSteps={totalSteps} answered={answered} />

      <AnimatePresence mode="wait">
        {!isFinished ? (
          <QuizCardItem
            key={stepCount}
            quiz={quiz[stepCount]}
            userSelectedOption={(v) => handleAnswer(v, quiz[stepCount])}
            lastAnswerCorrect={answered[stepCount]}
          />
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white shadow-xl rounded-3xl p-10 mt-12 text-center max-w-lg border border-gray-100"
          >
            <h2 className="text-3xl font-bold text-indigo-700 mb-4">🎉 Quiz Completed!</h2>
            <p className="text-lg text-gray-600 mb-4">
              You got <span className="font-semibold text-indigo-600">{correctCount}</span> out of{' '}
              {totalSteps} correct.
            </p>
            <motion.button
              onClick={handleRestart}
              whileHover={{ scale: 1.05 }}
              className="px-6 py-3 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-all"
            >
              Retry Quiz
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {!isFinished && (
        <QuizNavigation
          stepCount={stepCount}
          totalSteps={totalSteps}
          setStepCount={setStepCount}
        />
      )}
    <Link href={`/course/${courseId}`}><Button variant={'outline'} className={' fixed left-40 bottom-10 z-50 border-2 border-black'}>Go back</Button></Link>
    
    </div>
  );
}

export default Quiz;
