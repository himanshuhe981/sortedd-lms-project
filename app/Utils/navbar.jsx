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

//------------------

"use client";
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "../../components/ui/navbar-menu";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";


export function NavbarDemo() {
  return (
    <div className="relative w-full flex items-center justify-center">
      <Navbar className="top-2" />
    </div>
  );
}

function Navbar({ className }) {
  const [active, setActive] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}>
      {/* Desktop Menu - Show all items */}
      <div className="hidden md:block">
        <Menu setActive={setActive}>
          <Image src='LOGO_Sortedd.White_ai_1.svg' width={100} height={80} alt='logo' className="items-end"></Image>
          <MenuItem setActive={setActive} active={active} item="Services">
            <div className="flex flex-col space-y-4 text-sm">
              <HoveredLink href="/web-dev">Web Development</HoveredLink>
              <HoveredLink href="/interface-design">Interface Design</HoveredLink>
              <HoveredLink href="/seo">Search Engine Optimization</HoveredLink>
              <HoveredLink href="/branding">Branding</HoveredLink>
            </div>
          </MenuItem>
          <MenuItem setActive={setActive} active={active} item="Products">
            <div className="text-sm grid grid-cols-2 gap-10 p-4">
              <ProductItem
                title="Algochurn"
                href="https://algochurn.com"
                src="https://assets.aceternity.com/demos/algochurn.webp"
                description="Prepare for tech interviews like never before." />
              <ProductItem
                title="Tailwind Master Kit"
                href="https://tailwindmasterkit.com"
                src="https://assets.aceternity.com/demos/tailwindmasterkit.webp"
                description="Production ready Tailwind css components for your next project" />
              <ProductItem
                title="Moonbeam"
                href="https://gomoonbeam.com"
                src="https://assets.aceternity.com/demos/Screenshot+2024-02-21+at+11.51.31%E2%80%AFPM.png"
                description="Never write from scratch again. Go from idea to blog in minutes." />
              <ProductItem
                title="Rogue"
                href="https://userogue.com"
                src="https://assets.aceternity.com/demos/Screenshot+2024-02-21+at+11.47.07%E2%80%AFPM.png"
                description="Respond to government RFPs, RFIs and RFQs 10x faster using AI" />
            </div>
          </MenuItem>
          <MenuItem setActive={setActive} active={active} item="Pricing">
            <div className="flex flex-col space-y-4 text-sm">
              <HoveredLink href="/hobby">Hobby</HoveredLink>
              <HoveredLink href="/individual">Individual</HoveredLink>
              <HoveredLink href="/team">Team</HoveredLink>
              <HoveredLink href="/enterprise">Enterprise</HoveredLink>
            </div>
          </MenuItem>
          <Link href={'../dashboard'}><MenuItem setActive={setActive} item="Sign In"></MenuItem></Link>
        </Menu>
      </div>

      {/* Mobile Menu - Only show logo and hamburger */}
      <div className="md:hidden">
        <div className="flex items-center justify-between bg-black rounded-full border border-lime-400 px-6 py-3">
          <Image 
            src='LOGO_Sortedd.White_ai_1.svg' 
            width={80} 
            height={60} 
            alt='logo'
          />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-lime-400 hover:bg-lime-400/10 rounded-lg transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setMobileMenuOpen(false)}
            />
            
            {/* Mobile Menu */}
            <div className="fixed top-24 left-4 right-4 bg-black border border-lime-400 rounded-2xl shadow-xl z-50">
              <div className="p-6 space-y-6">
                {/* Services */}
                <div>
                  <button
                    onClick={() => setActive(active === "Services" ? null : "Services")}
                    className="w-full text-left text-white text-lg font-medium flex justify-between items-center hover:text-lime-400 transition-colors"
                  >
                    Services
                    <svg className={`w-4 h-4 transform transition-transform ${active === "Services" ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {active === "Services" && (
                    <div className="mt-3 ml-4 space-y-3">
                      <a href="/web-dev" className="block text-gray-300 hover:text-lime-400 transition-colors">Web Development</a>
                      <a href="/interface-design" className="block text-gray-300 hover:text-lime-400 transition-colors">Interface Design</a>
                      <a href="/seo" className="block text-gray-300 hover:text-lime-400 transition-colors">Search Engine Optimization</a>
                      <a href="/branding" className="block text-gray-300 hover:text-lime-400 transition-colors">Branding</a>
                    </div>
                  )}
                </div>

                {/* Products */}
                <div>
                  <button
                    onClick={() => setActive(active === "Products" ? null : "Products")}
                    className="w-full text-left text-white text-lg font-medium flex justify-between items-center hover:text-lime-400 transition-colors"
                  >
                    Products
                    <svg className={`w-4 h-4 transform transition-transform ${active === "Products" ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {active === "Products" && (
                    <div className="mt-3 ml-4 space-y-4">
                      <a href="https://algochurn.com" className="block p-3 rounded-lg bg-lime-400/5 hover:bg-lime-400/10 border border-lime-400/20 transition-colors">
                        <div className="font-medium text-white">Algochurn</div>
                        <div className="text-sm text-gray-300 mt-1">Prepare for tech interviews like never before.</div>
                      </a>
                      <a href="https://tailwindmasterkit.com" className="block p-3 rounded-lg bg-lime-400/5 hover:bg-lime-400/10 border border-lime-400/20 transition-colors">
                        <div className="font-medium text-white">Tailwind Master Kit</div>
                        <div className="text-sm text-gray-300 mt-1">Production ready Tailwind css components.</div>
                      </a>
                    </div>
                  )}
                </div>

                {/* Pricing */}
                <div>
                  <button
                    onClick={() => setActive(active === "Pricing" ? null : "Pricing")}
                    className="w-full text-left text-white text-lg font-medium flex justify-between items-center hover:text-lime-400 transition-colors"
                  >
                    Pricing
                    <svg className={`w-4 h-4 transform transition-transform ${active === "Pricing" ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {active === "Pricing" && (
                    <div className="mt-3 ml-4 space-y-3">
                      <a href="/hobby" className="block text-gray-300 hover:text-lime-400 transition-colors">Hobby</a>
                      <a href="/individual" className="block text-gray-300 hover:text-lime-400 transition-colors">Individual</a>
                      <a href="/team" className="block text-gray-300 hover:text-lime-400 transition-colors">Team</a>
                      <a href="/enterprise" className="block text-gray-300 hover:text-lime-400 transition-colors">Enterprise</a>
                    </div>
                  )}
                </div>

                {/* Sign In */}
                <div className="pt-4 border-t border-lime-400/20">
                  <a href="../dashboard/" className="block text-center text-black font-medium py-3 bg-lime-400 hover:bg-lime-500 rounded-lg transition-colors">
                    Sign In
                  </a>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}