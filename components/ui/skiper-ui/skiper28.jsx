// "use client";

// import {
//   motion,
//   useMotionTemplate,
//   useScroll,
//   useTransform,
// } from "framer-motion";

// import React, { useRef } from "react";

// const Skiper28 = () => {
//   const targetRef = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: targetRef,
//   });

//   const yMotionValue = useTransform(scrollYProgress, [0, 1], [487, 0]);
//   const transform = useMotionTemplate`rotateX(30deg) translateY(${yMotionValue}px) translateZ(10px)`;

//   return (
    
//       <div
//         ref={targetRef}
//         className="relative z-0 h-[300vh]  bg-[#ffffff] text-black ">
         
          
          
          
//         <div
//           className="absolute left-1/2 top-[1%] grid -translate-x-1/2 content-start justify-items-center gap-12 text-center text-black">
           
//             <div className="" >
             
//               <h1 className="lg:text-7xl text-4xl font-bold leading-tight text-center">         
//             <span className="text-[#BCE94C] ml-2  ">What You Get?</span>
//               </h1>            
//             </div>
//             <span>
             
//             </span>
//           <span
//             className="relative max-w-[12ch] text-xs uppercase leading-tight opacity-40 after:absolute after:left-1/2 after:top-full after:h-16 after:w-px after:bg-gradient-to-b after:from-white after:to-black after:content-['']">   
//             scroll down to see
//           </span>
//         </div>
//         <div
//           className="sticky top-0 mx-auto flex items-center justify-center bg-transparent "
//           style={{
//             transformStyle: "preserve-3d",
//             perspective: "200px",
//           }}>
//           <motion.div
//             style={{
//               transformStyle: "preserve-3d",
//               transform,
//             }}
//             className="font-false w-full max-w-4xl text-center text-6xl font-bold tracking-tighter text-[#000000]">
//             {/* Sortedd — your study life gets sorted,
//             No chaos, no stress — everything supported.
//             Notes, quizzes, flashcards — all assorted,
//             So your brain stays fresh, not over-exhausted.
//             Glow up your grades like you just got awarded,
//             Study smart, stay chill — that’s life with Sortedd.
//             .............................................................
//              */}
//              <div className="lg:text-7xl flex flex-col items-start text-6xl">
//               <div className="mt-8">
//                         Ai Crafted Courses.
//                       </div>
//                       <div className="text-[#8ebc1b] w-full flex justify-center">
//                        ~ Deep, Instant Notes.
//                       </div>
//                       <div>
//                         Smart, Fast Quizzes.
//                       </div>
//                       <div className="text-[#8ebc1b] w-full flex justify-center">
//                         ~AI-Powered Flashcards.
//                       </div>
//                       <div>
//                         Clear, Visual Mindmaps.
//                       </div>
//                       <div className="text-[#8ebc1b] w-full flex justify-center">
//                        ~ Fast, Smart Cheatcards.
//                       </div>
//                       <div className="text-6xl lg:text-8xl w-full flex justify-center">
//                         Learning. Sortedd.
//                       </div>
//               <div  className="text-[#8ebc1b]">
//                 .
//               </div>
//                <div  className="text-[#8ebc1b]">
//                 .
//               </div>
//                <div  className="text-[#8ebc1b]">
//                .
//               </div>
              
              
//              </div>
            
             
            
//             <div
//               className="absolute bottom-48 left-0 h-[60vh] w-full bg-linear-to-b from-transparent to-white-100 border-t-0 border border-gray-200 shadow-lg" />
//           </motion.div>
//         </div>
//       </div>
    
//   );
// };

// export { Skiper28 };

"use client";

import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "framer-motion";

import SplitText from '@/components/SplitText';

import React, { useRef } from "react";

const Skiper28 = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const yMotionValue = useTransform(scrollYProgress, [0, 1], [487, 0]);
  const transform = useMotionTemplate`rotateX(30deg) translateY(${yMotionValue}px) translateZ(10px)`;

  return (
    <div
      ref={targetRef}
      className="relative z-0 h-[300vh] bg-[#ffffff] text-gray-500 
        [background-size:20px_20px] 
        [background-image:radial-gradient(#d4d4d4_1px,transparent_1px)]
      "
    >
      <div className="absolute left-1/2 top-[1%] grid -translate-x-1/2 content-start justify-items-center gap-12 text-center text-black">
        <div className="mt-24">
          <h1 className="lg:text-7xl text-4xl font-bold leading-tight text-center">
            <SplitText
            // 'text' prop is gone!
            className=""
            delay={50}
            duration={0.6}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
          >
            {/* Pass the text and the span as children */}
          
            <span className="text-[#BCE94C] ml-2">What You Get?</span>
          </SplitText>
          </h1>
        </div>
        <span></span>
        <span className="relative max-w-[12ch] text-xs uppercase leading-tight opacity-40 after:absolute after:left-1/2 after:top-full after:h-16 after:w-px after:bg-gradient-to-b after:from-white after:to-black after:content-['']">
          scroll down to see
        </span>
      </div>
      <div
        className="sticky top-0 mx-auto flex items-center justify-center bg-transparent "
        style={{
          transformStyle: "preserve-3d",
          perspective: "200px",
        }}
      >
        <motion.div
          style={{
            transformStyle: "preserve-3d",
            transform,
          }}
          className="font-false w-full max-w-4xl text-center lg:text-6xl text-xl lg:font-bold font-semibold tracking-tighter text-[#000000] mx-18"
        >
          <div className="lg:text-7xl flex flex-col items-start text-6xl w-full px-12">
            <div className="mt-8">
              Ai Crafted Courses.
            </div>
            <div className="text-[#8ebc1b] w-full flex justify-center">
              ~ Deep, Instant Notes.
            </div>
            <div>
              Smart, Fast Quizzes.
            </div>
            <div className="text-[#8ebc1b] w-full flex justify-center">
              ~AI-Powered Flashcards.
            </div>
            <div>
              Clear, Visual Mindmaps.
            </div>
            <div className="text-[#8ebc1b] w-full flex justify-center">
              ~ Fast, Smart Cheatcards.
            </div>
            <div className="text-6xl lg:text-8xl w-full flex justify-center">
              Learning. Sortedd.
            </div>
            <div className="text-[#8ebc1b]">
              .
            </div>
            <div className="text-[#8ebc1b]">
              .
            </div>
            <div className="text-[#8ebc1b]">
              .
            </div>
          </div>

          <div className="absolute bottom-48 left-0 h-[60vh] lg:w-full bg-linear-to-b from-transparent to-white-100 border-t-0 border border-gray-200 shadow-lg " />
        </motion.div>
      </div>
    </div>
  );
};


