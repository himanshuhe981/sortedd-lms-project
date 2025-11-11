// import { Button } from '@/components/ui/button'
// import React from 'react'
// import ReactCardFlip from 'react-card-flip'

// function Flashcarditem({isFlipped,handleClick,flashcard}) {
//   return (
//     <div>
//      <ReactCardFlip isFlipped={isFlipped} flipDirection="vertical">
//         <div className='p-4 bg-black shadow-lg hover:bg-[#BCE94C] hover:text-black text-white flex items-center
//         justify-center rounded-lg cursor-pointer h-[250px] w-[200px]
//         lg:w-[500] lg:h-[600]
//         md:h-[350px] md:w-[300px]'onClick={handleClick}>
//           <div>
//             <h2 className='font-semibold text-3xl '>{flashcard?.front}</h2>
//             <h2 className='absolute bottom-12 left-46 text-sm font-light'>Click to see te answer</h2>
//           </div>
//         </div>

//          <div className='p-4 bg-white shadow-lg text-black  flex items-center
//           lg:w-[500] lg:h-[600]
//         justify-center rounded-lg cursor-pointer h-[250px] w-[200px]
//         md:h-[350px] md:w-[300px]'onClick={handleClick}>
//           <h2 className='font-semibold text-3xl '>{flashcard?.back}</h2>
//         </div>

        
//       </ReactCardFlip>
     
//     </div>
//   )
// }

// export default Flashcarditem

//-respoonsive version--------------------------

// import React from 'react'
// import ReactCardFlip from 'react-card-flip'

// function Flashcarditem({isFlipped, handleClick, flashcard}) {
//   return (
//     <div className="w-full max-w-md mx-auto">
//         <ReactCardFlip 
//             isFlipped={isFlipped} 
//             flipDirection="horizontal"
//             containerClassName="w-full"
//         >
//             {/* Front of Card - Question */}
//             <div 
//                 className='p-8 bg-white rounded-2xl shadow-sm border border-gray-200 
//                 flex items-center justify-center cursor-pointer 
//                 min-h-[280px] w-full
//                 md:min-h-[320px]
//                 lg:min-h-[350px]
//                 transition-all duration-300 hover:shadow-md hover:border-gray-300'
//                 onClick={handleClick}
//             >
//                 <div className="text-center">
//                     <div className="text-xs text-gray-400 mb-3 uppercase tracking-wide">
//                         Question
//                     </div>
//                     <h2 className='text-xl md:text-2xl font-medium text-gray-800 leading-relaxed'>
//                         {flashcard?.front}
//                     </h2>
//                     <p className="text-xs text-gray-500 mt-6 font-light">
//                         Click to reveal answer
//                     </p>
//                 </div>
//             </div>

//             {/* Back of Card - Answer */}
//             <div 
//                 className='p-8 bg-white rounded-2xl shadow-sm border border-[#BCE94C] 
//                 flex items-center justify-center cursor-pointer 
//                 min-h-[280px] w-full
//                 md:min-h-[320px]
//                 lg:min-h-[350px]
//                 transition-all duration-300'
//                 onClick={handleClick}
//             >
//                 <div className="text-center">
//                     <div className="text-xs text-[#BCE94C] mb-3 uppercase tracking-wide font-medium">
//                         Answer
//                     </div>
//                     <h2 className='text-xl md:text-2xl font-medium text-gray-800 leading-relaxed'>
//                         {flashcard?.back}
//                     </h2>
//                     <p className="text-xs text-gray-500 mt-6 font-light">
//                         Click to see question
//                     </p>
//                 </div>
//             </div>
//         </ReactCardFlip>
//     </div>
//   )
// }

// export default Flashcarditem

// import React from 'react'
// import ReactCardFlip from 'react-card-flip'

// function Flashcarditem({isFlipped, handleClick, flashcard, isActive}) {
//   return (
//     <div className="w-full max-w-md mx-auto transform transition-all duration-500">
//         <ReactCardFlip 
//             isFlipped={isFlipped} 
//             flipDirection="horizontal"
//             containerClassName="w-full"
//         >
//             {/* Front of Card - Question */}
//             <div 
//                 className={`p-8 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg border-2 border-gray-100 
//                 flex items-center justify-center cursor-pointer 
//                 min-h-[320px] w-full
//                 md:min-h-[360px]
//                 lg:min-h-[380px]
//                 transition-all duration-500 hover:shadow-2xl hover:scale-105 hover:border-[#BCE94C]/30
//                 ${isActive ? 'animate-fade-in' : 'opacity-70 scale-95'}`}
//                 onClick={handleClick}
//             >
//                 <div className="text-center transform transition-transform duration-300 hover:scale-105">
//                     <div className="text-xs text-gray-400 mb-4 uppercase tracking-widest font-semibold">
//                         Question
//                     </div>
//                     <h2 className='text-xl md:text-2xl font-normal text-gray-800 leading-relaxed'>
//                         {flashcard?.front}
//                     </h2>
//                     <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-400">
//                         <div className="w-2 h-2 bg-[#BCE94C] rounded-full animate-pulse"></div>
//                         <span>Click to reveal answer</span>
//                     </div>
//                 </div>
//             </div>

//             {/* Back of Card - Answer */}
//             <div 
//                 className={`p-8 bg-gradient-to-br from-white to-gray-50/80 backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-[#BCE94C]/40
//                 flex items-center justify-center cursor-pointer 
//                 min-h-[320px] w-full
//                 md:min-h-[360px]
//                 lg:min-h-[380px]
//                 transition-all duration-500 hover:shadow-2xl hover:scale-105
//                 ${isActive ? 'animate-fade-in' : 'opacity-70 scale-95'}`}
//                 onClick={handleClick}
//             >
//                 <div className="text-center transform transition-transform duration-300 hover:scale-105">
//                     <div className="text-xs text-[#BCE94C] mb-4 uppercase tracking-widest font-semibold">
//                         Answer
//                     </div>
//                     <h2 className='text-xl md:text-2xl font-normal text-gray-800 leading-relaxed'>
//                         {flashcard?.back}
//                     </h2>
//                     <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-400">
//                         <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
//                         <span>Click to see question</span>
//                     </div>
//                 </div>
//             </div>
//         </ReactCardFlip>
//     </div>
//   )
// }

// export default Flashcarditem

//---------------

import React from 'react'
import ReactCardFlip from 'react-card-flip'
import { motion } from 'framer-motion'

function Flashcarditem({isFlipped, handleClick, flashcard, isActive}) {
  return (
    <div className="w-full max-w-md mx-auto">
        <ReactCardFlip 
            isFlipped={isFlipped} 
            flipDirection="horizontal"
            containerClassName="w-full"
        >
            {/* Front of Card - Question */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`p-8 bg-white rounded-3xl shadow-lg border-2 border-gray-200 
                flex items-center justify-center cursor-pointer 
                min-h-[280px] w-full
                md:min-h-[320px]
                lg:min-h-[350px]
                transition-all duration-300 hover:shadow-xl hover:border-[#BCE94C] group`}
                onClick={handleClick}
            >
                <div className="text-center">
                    <div className="text-xs text-gray-400 mb-4 uppercase tracking-widest font-semibold">
                        Question
                    </div>
                    <h2 className='text-xl md:text-2xl font-normal text-gray-800 leading-relaxed'>
                        {flashcard?.front}
                    </h2>
                    <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-500">
                        <div className="w-2 h-2 bg-[#BCE94C] rounded-full group-hover:animate-pulse"></div>
                        <span>Click to reveal answer</span>
                    </div>
                </div>
            </motion.div>

            {/* Back of Card - Answer */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`p-8 bg-white rounded-3xl shadow-2xl border-2 border-[#BCE94C]
                flex items-center justify-center cursor-pointer 
                min-h-[280px] w-full
                md:min-h-[320px]
                lg:min-h-[350px]
                transition-all duration-300 group`}
                onClick={handleClick}
            >
                <div className="text-center">
                    <div className="text-xs text-[#BCE94C] mb-4 uppercase tracking-widest font-semibold">
                        Answer
                    </div>
                    <h2 className='text-xl md:text-2xl font-normal text-gray-800 leading-relaxed'>
                        {flashcard?.back}
                    </h2>
                    <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-500">
                        <div className="w-2 h-2 bg-gray-400 rounded-full group-hover:animate-pulse"></div>
                        <span>Click to see question</span>
                    </div>
                </div>
            </motion.div>
        </ReactCardFlip>
    </div>
  )
}

export default Flashcarditem