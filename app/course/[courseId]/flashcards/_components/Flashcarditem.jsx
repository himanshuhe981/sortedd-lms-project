import { Button } from '@/components/ui/button'
import React from 'react'
import ReactCardFlip from 'react-card-flip'

function Flashcarditem({isFlipped,handleClick,flashcard}) {
  return (
    <div>
     <ReactCardFlip isFlipped={isFlipped} flipDirection="vertical">
        <div className='p-4 bg-black shadow-lg hover:bg-[#BCE94C] hover:text-black text-white flex items-center
        justify-center rounded-lg cursor-pointer h-[250px] w-[200px]
        lg:w-[500] lg:h-[600]
        md:h-[350px] md:w-[300px]'onClick={handleClick}>
          <div>
            <h2 className='font-semibold text-3xl '>{flashcard?.front}</h2>
            <h2 className='absolute bottom-12 left-46 text-sm font-light'>Click to see te answer</h2>
          </div>
        </div>

         <div className='p-4 bg-white shadow-lg text-black  flex items-center
          lg:w-[500] lg:h-[600]
        justify-center rounded-lg cursor-pointer h-[250px] w-[200px]
        md:h-[350px] md:w-[300px]'onClick={handleClick}>
          <h2 className='font-semibold text-3xl '>{flashcard?.back}</h2>
        </div>

        
      </ReactCardFlip>
     
    </div>
  )
}

export default Flashcarditem