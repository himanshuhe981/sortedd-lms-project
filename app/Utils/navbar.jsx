// "use client";
// import React, { useState } from "react";
// import { HoveredLink, Menu, MenuItem, ProductItem } from "../../components/ui/navbar-menu";
// import { cn } from "@/lib/utils";
// import Image from "next/image";

// export function NavbarDemo() {
//   return (
//     <div className="relative w-full flex items-center justify-center">
//       <Navbar className="top-2 " />
      
//     </div>
//   );
// }

// function Navbar({
//   className
// }) {
//   const [active, setActive] = useState(null);
//   return (
//     <div
//       className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50 ", className)}>
//       <Menu setActive={setActive}  >
//         <Image src='LOGO_Sortedd.White_ai_1.svg' width={100} height={80} alt='logo' className="items-end"></Image>
//         <MenuItem setActive={setActive} active={active} item="Services">
//           <div className="flex flex-col space-y-4 text-sm">
//             <HoveredLink href="/web-dev">Web Development</HoveredLink>
//             <HoveredLink href="/interface-design">Interface Design</HoveredLink>
//             <HoveredLink href="/seo">Search Engine Optimization</HoveredLink>
//             <HoveredLink href="/branding">Branding</HoveredLink>
//           </div>
//         </MenuItem>
//         <MenuItem setActive={setActive} active={active} item="Products">
//           <div className="  text-sm grid grid-cols-2 gap-10 p-4 ">
//             <ProductItem
//               title="Algochurn"
//               href="https://algochurn.com"
//               src="https://assets.aceternity.com/demos/algochurn.webp"
//               description="Prepare for tech interviews like never before." />
//             <ProductItem
//               title="Tailwind Master Kit"
//               href="https://tailwindmasterkit.com"
//               src="https://assets.aceternity.com/demos/tailwindmasterkit.webp"
//               description="Production ready Tailwind css components for your next project" />
//             <ProductItem
//               title="Moonbeam"
//               href="https://gomoonbeam.com"
//               src="https://assets.aceternity.com/demos/Screenshot+2024-02-21+at+11.51.31%E2%80%AFPM.png"
//               description="Never write from scratch again. Go from idea to blog in minutes." />
//             <ProductItem
//               title="Rogue"
//               href="https://userogue.com"
//               src="https://assets.aceternity.com/demos/Screenshot+2024-02-21+at+11.47.07%E2%80%AFPM.png"
//               description="Respond to government RFPs, RFIs and RFQs 10x faster using AI" />
//           </div>
//         </MenuItem>
//         <MenuItem setActive={setActive} active={active} item="Pricing">
//           <div className="flex flex-col space-y-4 text-sm">
//             <HoveredLink href="/hobby">Hobby</HoveredLink>
//             <HoveredLink href="/individual">Individual</HoveredLink>
//             <HoveredLink href="/team">Team</HoveredLink>
//             <HoveredLink href="/enterprise">Enterprise</HoveredLink>
//           </div>
//         </MenuItem>
//         <MenuItem setActive={setActive}   item="Sign In"></MenuItem>
//       </Menu>
//     </div>
//   );
// }

//-----------

"use client";
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "../../components/ui/navbar-menu";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link"; // Import Link for "Sign In"
import { CheckIcon, XIcon } from "lucide-react"; // Import icons for Pricing

export function NavbarDemo() {
  return (
    <div className="relative w-full flex items-center justify-center">
      <Navbar className="top-2 " />
      
    </div>
  );
}

function Navbar({
  className
}) {
  const [active, setActive] = useState(null);
  return (
    <div
      className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50 ", className)}
    >
      <Menu setActive={setActive}  >
        <Image src='/LOGO_Sortedd.White_ai_1.svg' width={100} height={80} alt='logo' className="items-end"></Image>
        
        {/* --- 1. "Services" changed to "Features" --- */}
        <MenuItem setActive={setActive} active={active} item="Features">
          <div className="flex flex-col space-y-4 text-sm">
            <HoveredLink href="/features#notes">AI-Generated Notes</HoveredLink>
            <HoveredLink href="/features#flashcards">Smart Flashcards</HoveredLink>
            <HoveredLink href="/features#quizzes">Interactive Quizzes</HoveredLink>
            <HoveredLink href="/features#mindmaps">Visual Mindmaps</HoveredLink>
            <HoveredLink href="/features#cheatsheets">Quick Cheatsheets</HoveredLink>
          </div>
        </MenuItem>

        {/* --- 2. "Products" changed to "Use Cases" --- */}
        <MenuItem setActive={setActive} active={active} item="Use Cases">
          <div className=" text-sm grid grid-cols-2 gap-10 p-4 ">
            <ProductItem
              title="For Students"
              href="/use-cases#students"
              src="https://assets.aceternity.com/demos/algochurn.webp" // Placeholder image
              description="Ace your exams. Go from a topic to a complete study toolkit in seconds."
            />
            <ProductItem
              title="For Professionals"
              href="/use-cases#professionals"
              src="https://assets.aceternity.com/demos/tailwindmasterkit.webp" // Placeholder image
              description="Upskill faster. Learn new concepts and technologies 10x quicker."
            />
          </div>
        </MenuItem>

        {/* --- 3. "Pricing" dropdown content updated from your screenshot --- */}
        <MenuItem setActive={setActive} active={active} item="Pricing">
          {/* We use custom JSX here to match your pricing image perfectly */}
          <div className="flex gap-4 p-4">
            
            {/* Free Card */}
            <div className="flex flex-col p-4 bg-neutral-800 rounded-lg w-60">
              <h3 className="font-bold text-lg text-white">Free</h3>
              <p className="text-white text-3xl font-bold">
                0$ <span className="text-sm font-normal text-neutral-400">/month</span>
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex items-center text-neutral-300">
                  <CheckIcon className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>Create Up to 5 Notes</span>
                </li>
                <li className="flex items-center text-neutral-300">
                  <XIcon className="h-4 w-4 text-red-500 mr-2 flex-shrink-0" />
                  <span>Email Support</span>
                </li>
                <li className="flex items-center text-neutral-300">
                  <CheckIcon className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>Limited Help Center</span>
                </li>
              </ul>
            </div>
            
            {/* Monthly Card (Highlighted) */}
            <div className="flex flex-col p-4 bg-neutral-800 rounded-lg w-60 border-2 border-[#BCE94C]">
              <h3 className="font-bold text-lg text-white">Monthly Plan</h3>
              <p className="text-white text-3xl font-bold">
                9.99$ <span className="text-sm font-normal text-neutral-400">/month</span>
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex items-center text-neutral-300">
                  <CheckIcon className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>Unlimited Notes Generation</span>
                </li>
                <li className="flex items-center text-neutral-300">
                  <CheckIcon className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>Email Support</span>
                </li>
                <li className="flex items-center text-neutral-300">
                  <CheckIcon className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>Help Center Access</span>
                </li>
              </ul>
            </div>

          </div>
        </MenuItem>

        {/* --- 4. "Sign In" is wrapped in a Link --- */}
        <Link href="../dashboard" className="flex items-center">
          <MenuItem setActive={setActive} active={active} item="Sign In" />
        </Link>
      </Menu>
    </div>
  );
}