// 'use client'

// import React, { useState, useEffect } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// // I'm using your brand colors (black and #BCE94C)
// import { BookText, Layers, HelpCircle, GitFork, FileText } from 'lucide-react'

// // --- 1. Icon List (Your 5 Features) ---
// const features = [
//   { icon: BookText, label: 'Notes' },
//   { icon: Layers, label: 'Flashcards' },
//   { icon: HelpCircle, label: 'Quiz' },
//   { icon: GitFork, label: 'Mindmap' },
//   { icon: FileText, label: 'Cheatsheets' },
// ]

// // --- 2. The Main Component ---
// export function HeroAnimation() {
//   const [typedText, setTypedText] = useState('')
//   // --- FIX 1: Start at 'typing' to prevent loop
//   const [step, setStep] = useState('typing')
//   const fullText = 'Professional Ethics in Engineering'

//   // --- FIX 2: Corrected useEffect logic ---
//   // This hook now correctly progresses through each step without looping
//   useEffect(() => {
//     // Step 'typing': Runs the typing interval
//     if (step === 'typing') {
//       let i = 0
//       const interval = setInterval(() => {
//         setTypedText(fullText.substring(0, i + 1))
//         i++
//         if (i >= fullText.length) {
//           clearInterval(interval)
//           // Wait 500ms, then move to 'generating'
//           setTimeout(() => setStep('generating'), 500)
//         }
//       }, 75) // Typing speed

//       // This cleanup function is crucial
//       return () => clearInterval(interval)

//     // Step 'generating': Runs the generating timer
//     } else if (step === 'generating') {
//       const timeout = setTimeout(() => {
//         // Wait 1.5s, then move to 'done'
//         setStep('done')
//       }, 1500) // Generating time

//       // Cleanup function for this step
//       return () => clearTimeout(timeout)
//     }
    
//     // If step is 'idle' or 'done', this effect does nothing
//   }, [step, fullText]) // It re-runs when 'step' changes

//   return (
//     <div className="flex flex-col items-center justify-center p-4 h-56">
      
//       {/* --- 3. The Input Box (STYLE FIX) --- */}
//       <AnimatePresence>
//         {step !== 'done' && (
//           <motion.div
//             initial={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             // --- Changed bg-black to a border ---
//             className="flex w-full max-w-md items-center space-x-2 rounded-lg border border-gray-300 p-3"
//           >
//             <span className="text-gray-400">[</span>
//             {/* --- Changed text-white to text-black --- */}
//             <span className="text-black flex-1">{typedText}</span>
//             {step === 'typing' && (
//               /* --- Changed cursor to black --- */
//               <span className="h-5 w-0.5 animate-pulse bg-black" />
//             )}
//             <span className="text-gray-400">]</span>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* --- 4. The Generating Spinner --- */}
//       <AnimatePresence>
//         {step === 'generating' && (
//           <motion.div
//             initial={{ opacity: 0, scale: 0.5 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 0.5 }}
//             className="mt-8"
//           >
//             {/* Spinner color uses your brand color */}
//             <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-[#BCE94C]" />
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* --- 5. The Icon Fly-out --- */}
//       <AnimatePresence>
//         {step === 'done' && (
//           <motion.div
//             className="flex flex-wrap justify-center gap-4 md:gap-8 mt-8"
//             initial="hidden"
//             animate="visible"
//             variants={{
//               visible: {
//                 transition: {
//                   staggerChildren: 0.1,
//                 },
//               },
//             }}
//           >
//             {features.map((feature, i) => (
//               <FeatureIcon key={i} icon={feature.icon} label={feature.label} />
//             ))}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   )
// }

// // --- 6. Icon Helper Component (STYLE FIX) ---
// const FeatureIcon = ({ icon: Icon, label }) => {
//   const itemVariants = {
//     hidden: { opacity: 0, y: 20, scale: 0.5 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: { type: 'spring', stiffness: 300, damping: 20 },
//     },
//   }

//   return (
//     <motion.div
//       variants={itemVariants}
//       className="flex flex-col items-center gap-2 text-center"
//     >
//       {/* --- Changed bg-black to an outline style --- */}
//       <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm">
//         {/* Icon uses your brand color */}
//         <Icon className="h-8 w-8 text-[#BCE94C]" />
//       </div>
//       <span className="text-xs font-medium text-gray-700">{label}</span>
//     </motion.div>
//   )
// }

// 'use client'

// import React, { useState, useEffect } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import { BookText, Layers, HelpCircle, GitFork, FileText } from 'lucide-react'

// // --- 1. Icon List (Your 5 Features) ---
// const features = [
//   { icon: BookText, label: 'Notes' },
//   { icon: Layers, label: 'Flashcards' },
//   { icon: HelpCircle, label: 'Quiz' },
//   { icon: GitFork, label: 'Mindmap' },
//   { icon: FileText, label: 'Cheatsheets' },
// ]

// // --- 2. The Main Component ---
// export function HeroAnimation() {
//   const [typedText, setTypedText] = useState('')
//   const [step, setStep] = useState('window-in') // 'window-in', 'typing', 'generating', 'window-out', 'done'
//   const [iteration, setIteration] = useState(0) // Used to trigger the loop
//   const fullText = 'Professional Ethics in Engineering'

//   // --- This is the new, stable animation sequence ---
//   useEffect(() => {
//     let isCancelled = false; // Flag to stop animations on component unmount
    
//     const runAnimationSequence = async () => {
//       // 1. Reset and Animate Window IN
//       setStep('window-in');
//       setTypedText('');
//       await new Promise(r => setTimeout(r, 700)); // Wait for window to animate in
//       if (isCancelled) return;

//       // 2. Start Typing
//       setStep('typing');
//       for (let i = 0; i <= fullText.length; i++) {
//         if (isCancelled) return;
//         setTypedText(fullText.substring(0, i));
//         await new Promise(r => setTimeout(r, 75)); // Typing speed
//       }
//       if (isCancelled) return;
//       await new Promise(r => setTimeout(r, 500)); // Pause after typing
      
//       // 3. Start Generating
//       if (isCancelled) return;
//       setStep('generating');
//       await new Promise(r => setTimeout(r, 1200)); // Generating time
      
//       // 4. Animate Window OUT
//       if (isCancelled) return;
//       setStep('window-out');
//       await new Promise(r => setTimeout(r, 500)); // Wait for window to animate out
      
//       // 5. Show Icons
//       if (isCancelled) return;
//       setStep('done');
//       await new Promise(r => setTimeout(r, 3000)); // Time icons are visible
      
//       // 6. Restart the loop
//       if (isCancelled) return;
//       setIteration(i => i + 1); // This triggers the useEffect to run again
//     };
    
//     runAnimationSequence(); // Run the sequence

//     return () => {
//       isCancelled = true;
//     };
//   }, [iteration, fullText]); // Re-run *only* when 'iteration' changes

//   return (
//     // --- 3D "TABLE" WRAPPER ---
//     <motion.div 
//       className="w-full"
//       style={{
//         perspective: '1000px', 
//         transformStyle: 'preserve-3d',
//       }}
//     >
//       <motion.div
//         // --- 1. CHANGE 1: INCREASED AREA SIZE ---
//         className="flex flex-col items-center justify-center p-4 min-h-[350px] relative" // was min-h-[300px]
//         style={{ transformStyle: 'preserve-3d' }}
//         // --- 2. CHANGE 2: REDUCED TILT ---
//         initial={{ rotateX: 10, scale: 0.9 }} // was 50
//         animate={{ rotateX: 10,rotateY:-20, rotateZ:5, scale: 0.9 }} // was 50
//       >
        
//         {/* --- 3. The Perspective UI Card --- */}
//         <div 
//           // --- 3. CHANGE 3: INCREASED WINDOW SIZE ---
//           className="relative w-full max-w-lg h-40 md:h-44" // was h-36 md:h-40
//           style={{ transformStyle: 'preserve-3d' }}
//         >
//           <AnimatePresence>
//             {/* Show the window if step is NOT 'done' or 'idle' */}
//             {(step === 'window-in' || step === 'typing' || step === 'generating' || step === 'window-out') && (
//               <motion.div
//                 key="window"
//                 className="w-full h-full p-4 
//                            bg-transparent 
//                            border border-gray-300 rounded-xl" // Outline style
//                 style={{ transformOrigin: 'center bottom' }}
//                 initial={{ opacity: 0, y: 50, scale: 0.8, rotateX: 60 }} // Start tilted
//                 animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0, 
//                   transition: { duration: 0.7, ease: 'easeOut' } 
//                 }}
//                 exit={{ opacity: 0, y: -50, scale: 0.5, rotateX: 30,
//                   transition: { duration: 0.5, ease: 'easeIn' }
//                 }}
//               >
//                 {/* --- 4. The UI Card Content --- */}
                
//                 {/* Window "chrome" details */}
//                 <div className="absolute top-4 left-4 flex space-x-1.5">
//                   <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
//                   <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
//                   <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
//                 </div>
                
//                 <div className="pt-8">
//                   <label className="text-sm font-medium text-gray-500">
//                     What do you want to learn?
//                   </label>
                  
//                   {/* The "Input Field" area */}
//                   <div className="mt-2 flex w-full items-center space-x-2 rounded-lg border border-gray-300 p-3 h-12">
//                     <AnimatePresence mode="wait">
//                       {/* Show Typing... */}
//                       {(step === 'window-in' || step === 'typing') && (
//                         <motion.span
//                           key="typing"
//                           initial={{ opacity: 0 }}
//                           animate={{ opacity: 1 }}
//                           exit={{ opacity: 0 }}
//                           className="text-black flex-1 lg:text-lg text-xs"
//                         >
//                           {typedText}
//                           {step === 'typing' && (
//                             <span className="ml-0.5 h-5 w-0.5 animate-pulse bg-black" />
//                           )}
//                         </motion.span>
//                       )}

//                       {/* Show Generating... (This fixes the flicker) */}
//                       {(step === 'generating' || step === 'window-out') && (
//                         <motion.div
//                           key="generating"
//                           initial={{ opacity: 0 }}
//                           animate={{ opacity: 1 }}
//                           exit={{ opacity: 0 }}
//                           className="flex items-center space-x-2 w-full"
//                         >
//                           <div className="h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-[#BCE94C]" />
//                           <span className="text-gray-600 text-sm">Generating...</span>
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </div>
//                 </div>
//               </motion.div>
//             )}

//             {/* --- 5. The Icon Fly-out --- */}
//             {step === 'done' && (
//               <motion.div
//                 key="icons"
//                 className="absolute inset-0 flex flex-wrap items-center justify-center gap-4 md:gap-8"
//                 initial="hidden"
//                 animate="visible"
//                 exit="hidden"
//                 variants={{
//                   visible: { 
//                     opacity: 1, 
//                     transition: { staggerChildren: 0.1 } 
//                   },
//                   hidden: { 
//                     opacity: 0, 
//                     transition: { staggerChildren: 0.05, staggerDirection: -1 } 
//                   },
//                 }}
//               >
//                 {features.map((feature, i) => (
//                   <FeatureIcon key={i} icon={feature.icon} label={feature.label} />
//                 ))}
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </motion.div>
//     </motion.div>
//   )
// }

// // --- 6. Icon Helper Component (Unchanged) ---
// const FeatureIcon = ({ icon: Icon, label }) => {
//   const itemVariants = {
//     hidden: { opacity: 0, y: 20, scale: 0.5 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: { type: 'spring', stiffness: 300, damping: 20 },
//     },
//   }

//   return (
  
//       <motion.div
//       variants={itemVariants}
//       className="flex flex-col items-center gap-2 text-center"
//     >
//       <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm">
//         <Icon className="h-8 w-8 text-[#BCE94C]" />
//       </div>
//       <span className="text-xs font-medium text-gray-700">{label}</span>
      
//     </motion.div>
    
//   )
// }



//---------------------

'use client'
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookText, Layers, HelpCircle, GitFork, FileText } from 'lucide-react'

const features = [
  { icon: BookText, label: 'Notes' },
  { icon: Layers, label: 'Flashcards' },
  { icon: HelpCircle, label: 'Quiz' },
  { icon: GitFork, label: 'Mindmap' },
  { icon: FileText, label: 'Cheatsheets' },
]

export function HeroAnimation() {
  const [typedText, setTypedText] = useState('')
  const [step, setStep] = useState('window-in')
  const [iteration, setIteration] = useState(0)
  const fullText = 'Professional Ethics in Engineering'

  useEffect(() => {
    let isCancelled = false;
    
    const runAnimationSequence = async () => {
      // Reset
      setStep('window-in');
      setTypedText('');
      await new Promise(r => setTimeout(r, 700));
      if (isCancelled) return;

      // Typing
      setStep('typing');
      for (let i = 0; i <= fullText.length; i++) {
        if (isCancelled) return;
        setTypedText(fullText.substring(0, i));
        await new Promise(r => setTimeout(r, 75));
      }
      if (isCancelled) return;
      await new Promise(r => setTimeout(r, 500));
      
      // Generating
      if (isCancelled) return;
      setStep('generating');
      await new Promise(r => setTimeout(r, 1200));
      
      // Window out
      if (isCancelled) return;
      setStep('window-out');
      await new Promise(r => setTimeout(r, 500));
      
      // Show icons
      if (isCancelled) return;
      setStep('done');
      await new Promise(r => setTimeout(r, 3000));
      
      // Restart
      if (isCancelled) return;
      setIteration(i => i + 1);
    };
    
    runAnimationSequence();

    return () => {
      isCancelled = true;
    };
  }, [iteration, fullText]);

  return (
    <div className="w-full max-w-md mx-auto lg:max-w-lg">
      <motion.div
        className="flex flex-col items-center justify-center p-4 min-h-[280px] lg:min-h-[320px] relative"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        
        {/* Animation Container */}
        <div className="relative w-full h-40 lg:h-44">
          <AnimatePresence>
            {/* Input Window */}
            {(step === 'window-in' || step === 'typing' || step === 'generating' || step === 'window-out') && (
              <motion.div
                key="window"
                className="w-full h-full p-4 bg-white border-2 border-gray-200 rounded-2xl shadow-lg"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                {/* Window Chrome */}
                <div className="absolute top-4 left-4 flex space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                
                <div className="pt-8">
                  <label className="text-sm font-medium text-gray-500">
                    What do you want to learn?
                  </label>
                  
                  {/* Input Field */}
                  <div className="mt-2 flex w-full items-center rounded-lg border border-gray-300 p-3 h-12 bg-gray-50">
                    <AnimatePresence mode="wait">
                      {/* Typing State */}
                      {(step === 'window-in' || step === 'typing') && (
                        <motion.span
                          key="typing"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="text-gray-800 flex-1 text-sm lg:text-base font-medium"
                        >
                          {typedText}
                          {step === 'typing' && (
                            <span className="ml-0.5 h-5 w-0.5 animate-pulse bg-black" />
                          )}
                        </motion.span>
                      )}

                      {/* Generating State */}
                      {(step === 'generating' || step === 'window-out') && (
                        <motion.div
                          key="generating"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center space-x-3 w-full"
                        >
                          <div className="h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-[#BCE94C]" />
                          <span className="text-gray-600 text-sm font-medium">Generating your course...</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Icons Grid */}
            {step === 'done' && (
              <motion.div
                key="icons"
                className="absolute inset-0 flex flex-wrap items-center justify-center gap-3 lg:gap-6"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={{
                  visible: { 
                    opacity: 1, 
                    transition: { staggerChildren: 0.1 } 
                  },
                  hidden: { 
                    opacity: 0, 
                    transition: { staggerChildren: 0.05 } 
                  },
                }}
              >
                {features.map((feature, i) => (
                  <FeatureIcon key={i} icon={feature.icon} label={feature.label} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

const FeatureIcon = ({ icon: Icon, label }) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', stiffness: 300, damping: 20 },
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      className="flex flex-col items-center gap-2 text-center"
    >
      <div className="flex h-14 w-14 lg:h-16 lg:w-16 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
        <Icon className="h-6 w-6 lg:h-7 lg:w-7 text-[#BCE94C]" />
      </div>
      <span className="text-xs font-medium text-gray-700">{label}</span>
    </motion.div>
  );
}