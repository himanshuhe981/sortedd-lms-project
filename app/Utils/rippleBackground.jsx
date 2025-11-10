"use client";
import React from "react";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroAnimation } from "@/components/HeroAnimation";

import SplitText from "@/components/SplitText";

export function BackgroundRippleEffectDemo() {




  return (
    <div
      className="relative flex min-h-screen w-full flex-col items-start justify-start overflow-hidden">
      <BackgroundRippleEffect />
      <div className="mt-60 w-full">
        {/* <h2
          className="relative z-10 mx-auto max-w-4xl text-center text-4xl font-bold text-neutral-800 md:text-4xl lg:text-7xl dark:text-neutral-100">
            
            <SplitText
                text="Stop Studying Messy. Keep Your Brain "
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
 
            />

            <span className="text-[#BCE94C] ml-2">sortedd</span>
           <div className="text-lg mt-4 font-light text-gray-500">Turn any topic into a complete course with AI in seconds.</div>
        </h2> */}

        <h2
  className="relative z-10 mx-auto max-w-4xl text-center text-4xl font-bold text-neutral-800 md:text-4xl lg:text-7xl dark:text-neutral-100"
>
  
  <SplitText
    // 'text' prop is removed. The text is now a child.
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
    {/* This entire line will now be animated, character by character */}
    Stop Studying Messy. Keep Your Brain{" "}
    <span className="text-[#BCE94C] ml-2">sortedd</span>
  </SplitText>

  <div className="text-lg mt-4 font-light text-gray-500">
    Turn any topic into a complete course with AI in seconds.
  </div>
</h2>
        <div
          className="relative z-10 mx-auto mt-4 max-w-xl text-center text-neutral-800 dark:text-neutral-500">
          <div>
                <Link href={'../../../dashboard'}><Button variant={'outline'}  className={'rounded-4xl w-50 h-12 border-[#BCE94C] border-2 bg-black text-white mt-4 mb-4 hover:bg-transparent hover:border-black hover:ring-2 hover:focus-ring-4 hover:ring-offset-2 hover:text-black z-10'}>Get started for free</Button></Link>
          </div>
           <div className="relative z-10 mx-auto mt-4 flex w-full max-w-6xl items-center justify-center gap-24 px-6">

  {/* Text + Arrow */}
  <div className="relative flex flex-col items-start">
    <h2 className="text-4xl font-bold text-neutral-800 dark:text-neutral-100">
      How it works?
    </h2>

    {/* Curved Arrow */}
    <svg
      className="absolute -right-16 top-8 w-28 h-28 text-neutral-800 dark:text-neutral-100"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="M10,80 C40,10 80,10 90,40" />
      <polyline points="88,25 90,40 75,38" />
    </svg>
  </div>

  {/* Hero Animation (No compression) */}
  <div className="shrink-0 w-full max-w-[560px]">
    <HeroAnimation />
  </div>

</div>
      
        </div>
      </div>
    </div>
  );

}
