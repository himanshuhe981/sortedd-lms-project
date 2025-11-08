'use client'
import React from 'react'
import Image from 'next/image'
import { useUser } from '@clerk/nextjs'
import TextType from '@/components/TextType'

function WelcomeBanner() {

    const {user}=useUser();
    console.log(user,'asli');
    

  return (
    <div className='mx-12 mt-4'>

      <TextType 
  text={[
    `Welcome Back! ${user?.fullName ?? ""}`,
    "Its time to get back and start learning",
    "Happy Learning ..."
  ]}
  typingSpeed={100}
  pauseDuration={1500}
  showCursor={true}
  cursorCharacter="|"
  textColors={[
    "#000000",
    "#BCE94C",
    "#000000"
  ]}

  className='font-bold text-5xl mt-4 mb-4'
/>
      {/* <div className='pd-5 px text-white bg-primary rounded-lg w-full flex items-center gap-6'>
        <Image src={'/laptop.png'} alt='laptop_pic' width={100} height={100}></Image>
        <div>
            <h2 className='font-bold text-3xl'>Welcome Back! {user?.fullName} </h2>
            <p>Its time to get back and start learning</p>
        </div>
    </div> */}
    </div>
    
  )
}

export default WelcomeBanner