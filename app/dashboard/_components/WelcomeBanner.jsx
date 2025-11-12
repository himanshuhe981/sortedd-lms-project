// 'use client'
// import React from 'react'
// import Image from 'next/image'
// import { useUser } from '@clerk/nextjs'
// import TextType from '@/components/TextType'

// function WelcomeBanner() {

//     const {user}=useUser();
//     console.log(user,'asli');
    

//   return (
//     <div className='mx-12 mt-4'>

//       <TextType 
//   text={[
//     `Welcome Back! ${user?.fullName ?? ""}`,
//     "Its time to get back and start learning",
//     "Happy Learning ..."
//   ]}
//   typingSpeed={100}
//   pauseDuration={1500}
//   showCursor={true}
//   cursorCharacter="|"
//   textColors={[
//     "#000000",
//     "#BCE94C",
//     "#000000"
//   ]}

//   className='font-bold text-5xl mt-4 mb-4'
// />
//       {/* <div className='pd-5 px text-white bg-primary rounded-lg w-full flex items-center gap-6'>
//         <Image src={'/laptop.png'} alt='laptop_pic' width={100} height={100}></Image>
//         <div>
//             <h2 className='font-bold text-3xl'>Welcome Back! {user?.fullName} </h2>
//             <p>Its time to get back and start learning</p>
//         </div>
//     </div> */}
//     </div>
    
//   )
// }

// export default WelcomeBanner

//------------------------------------------

'use client'
import React from 'react'
import { useUser } from '@clerk/nextjs'
import TextType from '@/components/TextType'

function WelcomeBanner() {
    const { user } = useUser();
    
    // Optimized text for different screen sizes
    const userName = user?.firstName || user?.fullName || "";
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    
    const textSequences = isMobile 
        ? [
            `Hi, ${userName}!`,
            "Let's learn",
            "Ready to grow..."
          ]
        : [
            `Welcome Back, ${userName}!`,
            "Time to learn & grow", 
            "Happy Learning..."
          ];

    return (
        <div className='mx-4 sm:mx-6 lg:mx-8 xl:mx-12 mt-4 mb-6 lg:mb-8'>
            {/* Container with fixed height to prevent layout shift */}
            <div className="min-h-[60px] sm:min-h-[80px] md:min-h-[100px] lg:min-h-[120px] flex items-center">
                <TextType 
                    text={textSequences}
                    typingSpeed={isMobile ? 80 : 80}
                    pauseDuration={isMobile ? 1000 : 1200}
                    showCursor={true}
                    cursorCharacter="|"
                    textColors={[
                        "#000000",
                        "#BCE94C",
                        "#000000"
                    ]}
                    className='font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight'
                />
            </div>
        </div>
    )
}

export default WelcomeBanner

//---------

