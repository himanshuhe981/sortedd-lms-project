import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils' 

function Footer() {
  const linkClasses = "relative text-gray-300 hover:text-[#BCE94C] transition-colors duration-300 overflow-hidden";
  const hoverUnderlineClasses = "after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#BCE94C] after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100";

  return (
    <div 
      className={cn(
        'relative w-full bg-black text-white p-8 md:p-12 overflow-hidden', 
        
        // --- THIS LINE IS CHANGED ---
        '[background-size:20px_20px]',
        // Changed 0.07 (7%) to 0.2 (20%) for visibility
        '[background-image:radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)]' 
        // --- END OF CHANGE ---
      )}
    >
      <div className="container mx-auto relative z-10">
        
        {/* ... (rest of your footer content) ... */}

        <div className='flex flex-col md:flex-row justify-between items-start gap-10'>
          <div className="flex-shrink-0">
            <Image 
              src="/LOGO_Sortedd.White_ai_1.svg" 
              alt="Sortedd Logo" 
              width={120} 
              height={40} 
              className="h-16 w-auto" 
            />
            <p className="mt-2 text-gray-400 text-m">
              Learning. Sortedd.
            </p>
          </div>
          
          <div className="flex gap-10 md:gap-16">
            <div>
              <h3 className="font-bold text-lg mb-4">Product</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/features" className={cn(linkClasses, hoverUnderlineClasses)}>
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className={cn(linkClasses, hoverUnderlineClasses)}>
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">Legal</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/privacy" className={cn(linkClasses, hoverUnderlineClasses)}>
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className={cn(linkClasses, hoverUnderlineClasses)}>
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="my-8 border-gray-700" />
        <div className="text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Sortedd. All rights reserved.
        </div>
        
      </div>
    </div>
  )
}

export default Footer