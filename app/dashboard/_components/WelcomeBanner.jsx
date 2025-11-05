'use client'
import React from 'react'
import Image from 'next/image'
import { useUser } from '@clerk/nextjs'

function WelcomeBanner() {

    const {user}=useUser();
    console.log(user,'asli');

  return (
    <div className='pd-5 text-white bg-primary rounded-lg w-full flex items-center gap-6'>
        <Image src={'/laptop.png'} alt='laptop_pic' width={100} height={100}></Image>
        <div>
            <h2 className='font-bold text-3xl'>Welcome Back! {user?.fullName} </h2>
            <p>Its time to get back and start learning</p>
        </div>
    </div>
    
  )
}

export default WelcomeBanner