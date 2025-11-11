// "use client";
// import React from "react";
// import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { HeroAnimation } from "@/components/HeroAnimation";

// import SplitText from "@/components/SplitText";

// export function BackgroundRippleEffectDemo() {




//   return (
//     <div
//       className="relative flex min-h-screen w-full flex-col items-start justify-start overflow-hidden ">
//       <BackgroundRippleEffect />
//       <div className="lg:mt-60 lg:w-full mt-30 px-16">
//         {/* <h2
//           className="relative z-10 mx-auto max-w-4xl text-center text-4xl font-bold text-neutral-800 md:text-4xl lg:text-7xl dark:text-neutral-100">
            
//             <SplitText
//                 text="Stop Studying Messy. Keep Your Brain "
//                 className=""
//                 delay={50}
//                 duration={0.6}
//                 ease="power3.out"
//                 splitType="chars"
//                 from={{ opacity: 0, y: 40 }}
//                 to={{ opacity: 1, y: 0 }}
//                 threshold={0.1}
//                 rootMargin="-100px"
//                 textAlign="center"
 
//             />

//             <span className="text-[#BCE94C] ml-2">sortedd</span>
//            <div className="text-lg mt-4 font-light text-gray-500">Turn any topic into a complete course with AI in seconds.</div>
//         </h2> */}

//         <h2
//   className="relative z-10 mx-auto max-w-4xl text-center text-3xl   mt-8 font-bold text-neutral-800 md:text-4xl lg:text-7xl dark:text-neutral-100"
// >
  
//   <SplitText
//     // 'text' prop is removed. The text is now a child.
//     className=""
//     delay={50}
//     duration={0.6}
//     ease="power3.out"
//     splitType="chars"
//     from={{ opacity: 0, y: 40 }}
//     to={{ opacity: 1, y: 0 }}
//     threshold={0.1}
//     rootMargin="-100px"
//     textAlign="center"
//   >
//     {/* This entire line will now be animated, character by character */}
//     Stop Studying Messy. Keep Your Brain{" "}
//     <span className="text-[#BCE94C] ml-2">sortedd</span>
//   </SplitText>

//   <div className="lg:text-lg mt-4 font-light text-gray-500 text-sm">
//     Turn any topic into a complete course with AI in seconds.
//   </div>
// </h2>
//         <div
//           className="relative z-10 mx-auto mt-4 max-w-xl text-center text-neutral-800 dark:text-neutral-500">
//           <div>
//                 <Link href={'../../../dashboard'}><Button variant={'outline'}  className={'rounded-4xl lg:w-50 lg:h-12 text-xs h-10 border-[#BCE94C] border-2 bg-black text-white mt-4 mb-4 hover:bg-transparent hover:border-black hover:ring-2 hover:focus-ring-4 hover:ring-offset-2 hover:text-black z-10'}>Get started for free</Button></Link>
//           </div>
//            <div className="relative z-10 mx-auto mt-4 flex w-full max-w-6xl items-center justify-center gap-24 px-6">

//   {/* Text + Arrow */}
//   <div className="relative flex flex-col items-start">
//     <h2 className="text-4xl font-bold text-neutral-800 dark:text-neutral-100">
//       How it works?
//     </h2>

//     {/* Curved Arrow */}
//     <svg
//       className="absolute -right-16 top-8 w-28 h-28 text-neutral-800 dark:text-neutral-100"
//       viewBox="0 0 100 100"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="3"
//       strokeLinecap="round"
//     >
//       <path d="M10,80 C40,10 80,10 90,40" />
//       <polyline points="88,25 90,40 75,38" />
//     </svg>
//   </div>

//   {/* Hero Animation (No compression) */}
//   <div className="shrink-0 lg:w-full max-w-[560px] w-48 ">
//     <HeroAnimation />
//   </div>

// </div>
      
//         </div>
//       </div>
//     </div>
//   );

// }

//-------------------

// "use client";
// import React from "react";
// import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { HeroAnimation } from "@/components/HeroAnimation";
// import SplitText from "@/components/SplitText";
// import { ArrowRight, Sparkles, BookOpen, Zap, Users } from 'lucide-react';

// export function BackgroundRippleEffectDemo() {
//   return (
//     <div className="relative flex min-h-screen w-full flex-col items-center justify-start overflow-hidden bg-white">
//       <BackgroundRippleEffect />
      
//       {/* Main Content */}
//       <div className="relative z-20 w-full px-4 sm:px-6 lg:px-8 mt-20 lg:mt-40">
//         {/* Hero Text */}
//         <div className="text-center mb-8 lg:mb-16">
//           <h2 className="relative z-10 mx-auto max-w-4xl text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold text-neutral-800">
//             <SplitText
//               className=""
//               delay={50}
//               duration={0.6}
//               ease="power3.out"
//               splitType="chars"
//               from={{ opacity: 0, y: 40 }}
//               to={{ opacity: 1, y: 0 }}
//               threshold={0.1}
//               rootMargin="-100px"
//               textAlign="center"
//             >
//               Stop Studying Messy. Keep Your Brain{" "}
//               <span className="text-[#BCE94C] ml-2">sortedd</span>
//             </SplitText>
//           </h2>
          
//           <p className="relative z-10 mx-auto mt-4 lg:mt-6 max-w-2xl text-base sm:text-lg lg:text-xl text-gray-600 font-light">
//             Turn any topic into a complete course with AI in seconds. Flashcards, notes, quizzes, and more - automatically generated.
//           </p>

//           {/* CTA Button */}
//           <div className="relative z-10 mt-8 lg:mt-12">
//             <Link href={'/dashboard'}>
//               <Button className="rounded-full bg-black hover:bg-[#BCE94C] hover:text-black text-white px-8 py-6 text-base lg:text-lg font-semibold transition-all duration-300 group shadow-lg">
//                 <Sparkles className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
//                 Get started for free
//                 <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
//               </Button>
//             </Link>
//           </div>
//         </div>

//         {/* Features Grid */}
//         <div className="relative z-10 mx-auto mt-12 lg:mt-16 max-w-5xl grid grid-cols-1 sm:grid-cols-3 gap-6 px-4">
//           <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-sm">
//             <Zap className="w-8 h-8 text-[#BCE94C] mx-auto mb-4" />
//             <h3 className="font-semibold text-gray-900 mb-2">AI-Powered</h3>
//             <p className="text-gray-600 text-sm">Generate complete courses from any topic in seconds</p>
//           </div>
//           <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-sm">
//             <BookOpen className="w-8 h-8 text-[#BCE94C] mx-auto mb-4" />
//             <h3 className="font-semibold text-gray-900 mb-2">Multiple Formats</h3>
//             <p className="text-gray-600 text-sm">Notes, flashcards, quizzes, mindmaps & cheatsheets</p>
//           </div>
//           <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-sm">
//             <Users className="w-8 h-8 text-[#BCE94C] mx-auto mb-4" />
//             <h3 className="font-semibold text-gray-900 mb-2">Personalized</h3>
//             <p className="text-gray-600 text-sm">Tailored to your learning style and difficulty level</p>
//           </div>
//         </div>

//         {/* Hero Animation Section */}
//         <div className="relative z-10 mx-auto mt-16 lg:mt-24 max-w-6xl px-4">
//           <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
            
//             {/* Left Content */}
//             <div className="flex-1 text-left max-w-lg">
//               <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
//                 See it in action
//               </h3>
//               <p className="text-gray-600 text-lg mb-6">
//                 Watch how a simple topic transforms into a complete learning experience with multiple study formats.
//               </p>
              
//               {/* Steps */}
//               <div className="space-y-4">
//                 <div className="flex items-center gap-3">
//                   <div className="w-6 h-6 bg-[#BCE94C] rounded-full flex items-center justify-center text-sm font-bold text-black">1</div>
//                   <span className="text-gray-700">Enter your topic</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <div className="w-6 h-6 bg-[#BCE94C] rounded-full flex items-center justify-center text-sm font-bold text-black">2</div>
//                   <span className="text-gray-700">AI generates course content</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <div className="w-6 h-6 bg-[#BCE94C] rounded-full flex items-center justify-center text-sm font-bold text-black">3</div>
//                   <span className="text-gray-700">Get multiple study formats</span>
//                 </div>
//               </div>
//             </div>

//             {/* Right Content - Hero Animation */}
//             <div className="flex-1 flex justify-center lg:justify-end">
//               <div className="w-full max-w-md lg:max-w-lg">
//                 <HeroAnimation />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Background Decoration */}
//       <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-10"></div>
//     </div>
//   );
// }


// "use client";
// import React, { useRef } from "react";
// import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { HeroAnimation } from "@/components/HeroAnimation";
// import SplitText from "@/components/SplitText";
// import { ArrowRight, Sparkles, BookOpen, Zap, Users, CheckCircle, Rocket, Target, Clock } from 'lucide-react';
// import { motion, useInView } from "framer-motion";

// export function BackgroundRippleEffectDemo() {
//   const featuresRef = useRef(null);
//   const featuresInView = useInView(featuresRef, { once: true, margin: "-100px" });

//   const testimonialsRef = useRef(null);
//   const testimonialsInView = useInView(testimonialsRef, { once: true, margin: "-100px" });

//   const ctaRef = useRef(null);
//   const ctaInView = useInView(ctaRef, { once: true, margin: "-100px" });

//   return (
//     <div className="relative flex min-h-screen w-full flex-col items-center justify-start overflow-hidden bg-white">
//       <BackgroundRippleEffect />
      
//       {/* Main Content */}
//       <div className="relative z-20 w-full px-4 sm:px-6 lg:px-8 mt-20 lg:mt-40">
//         {/* Hero Text */}
//         <div className="text-center mb-8 lg:mb-16">
//           <h2 className="relative z-10 mx-auto max-w-4xl text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold text-neutral-800">
//             <SplitText
//               className=""
//               delay={50}
//               duration={0.6}
//               ease="power3.out"
//               splitType="chars"
//               from={{ opacity: 0, y: 40 }}
//               to={{ opacity: 1, y: 0 }}
//               threshold={0.1}
//               rootMargin="-100px"
//               textAlign="center"
//             >
//               Stop Studying Messy. Keep Your Brain{" "}
//               <span className="text-[#BCE94C] ml-2">sortedd</span>
//             </SplitText>
//           </h2>
          
//           <p className="relative z-10 mx-auto mt-4 lg:mt-6 max-w-2xl text-base sm:text-lg lg:text-xl text-gray-600 font-light">
//             Turn any topic into a complete course with AI in seconds. Flashcards, notes, quizzes, and more - automatically generated.
//           </p>

//           {/* CTA Button */}
//           <div className="relative z-10 mt-8 lg:mt-12">
//             <Link href={'/dashboard'}>
//               <Button className="rounded-full bg-black hover:bg-[#BCE94C] hover:text-black text-white px-8 py-6 text-base lg:text-lg font-semibold transition-all duration-300 group shadow-lg">
//                 <Sparkles className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
//                 Get started for free
//                 <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
//               </Button>
//             </Link>
//           </div>
//         </div>

//         {/* Hero Animation Section */}
//         <div className="relative z-10 mx-auto mt-16 lg:mt-24 max-w-6xl px-4 mb-32">
//           <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
            
//             {/* Left Content */}
//             <div className="flex-1 text-left max-w-lg">
//               <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
//                 See it in action
//               </h3>
//               <p className="text-gray-600 text-lg mb-6">
//                 Watch how a simple topic transforms into a complete learning experience with multiple study formats.
//               </p>
              
//               {/* Steps */}
//               <div className="space-y-4">
//                 <div className="flex items-center gap-3">
//                   <div className="w-6 h-6 bg-[#BCE94C] rounded-full flex items-center justify-center text-sm font-bold text-black">1</div>
//                   <span className="text-gray-700">Enter your topic</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <div className="w-6 h-6 bg-[#BCE94C] rounded-full flex items-center justify-center text-sm font-bold text-black">2</div>
//                   <span className="text-gray-700">AI generates course content</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <div className="w-6 h-6 bg-[#BCE94C] rounded-full flex items-center justify-center text-sm font-bold text-black">3</div>
//                   <span className="text-gray-700">Get multiple study formats</span>
//                 </div>
//               </div>
//             </div>

//             {/* Right Content - Hero Animation */}
//             <div className="flex-1 flex justify-center lg:justify-end">
//               <div className="w-full max-w-md lg:max-w-lg">
//                 <HeroAnimation />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Features Section with Scroll Animation */}
//         <div ref={featuresRef} className="relative z-10 mx-auto max-w-7xl px-4 mb-32">
//           <motion.div
//             initial={{ opacity: 0, y: 60 }}
//             animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             className="text-center mb-16"
//           >
//             <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
//               Why Choose <span className="text-[#BCE94C]">sortedd</span>?
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Transform your learning experience with AI-powered tools designed for modern students and professionals.
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {/* Feature Card 1 */}
//             <motion.div
//               initial={{ opacity: 0, y: 40 }}
//               animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
//               transition={{ duration: 0.6, delay: 0.1 }}
//               className="bg-white rounded-3xl p-8 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300 group hover:shadow-xl"
//             >
//               <div className="p-4 bg-black rounded-2xl w-fit mb-6 group-hover:bg-[#BCE94C] transition-colors">
//                 <Zap className="w-8 h-8 text-white group-hover:text-black" />
//               </div>
//               <h3 className="text-2xl font-bold text-gray-900 mb-4">Lightning Fast</h3>
//               <p className="text-gray-600 mb-6">
//                 Generate complete courses with notes, flashcards, and quizzes in under 60 seconds. No more manual content creation.
//               </p>
//               <ul className="space-y-3">
//                 <li className="flex items-center gap-3 text-gray-700">
//                   <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
//                   <span>Instant course generation</span>
//                 </li>
//                 <li className="flex items-center gap-3 text-gray-700">
//                   <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
//                   <span>Multiple formats simultaneously</span>
//                 </li>
//                 <li className="flex items-center gap-3 text-gray-700">
//                   <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
//                   <span>24/7 AI assistance</span>
//                 </li>
//               </ul>
//             </motion.div>

//             {/* Feature Card 2 */}
//             <motion.div
//               initial={{ opacity: 0, y: 40 }}
//               animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
//               transition={{ duration: 0.6, delay: 0.2 }}
//               className="bg-white rounded-3xl p-8 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300 group hover:shadow-xl"
//             >
//               <div className="p-4 bg-black rounded-2xl w-fit mb-6 group-hover:bg-[#BCE94C] transition-colors">
//                 <Target className="w-8 h-8 text-white group-hover:text-black" />
//               </div>
//               <h3 className="text-2xl font-bold text-gray-900 mb-4">Smart Learning</h3>
//               <p className="text-gray-600 mb-6">
//                 Adaptive content that matches your learning style and progress. Track your improvement with detailed analytics.
//               </p>
//               <ul className="space-y-3">
//                 <li className="flex items-center gap-3 text-gray-700">
//                   <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
//                   <span>Personalized difficulty levels</span>
//                 </li>
//                 <li className="flex items-center gap-3 text-gray-700">
//                   <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
//                   <span>Progress tracking & analytics</span>
//                 </li>
//                 <li className="flex items-center gap-3 text-gray-700">
//                   <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
//                   <span>Spaced repetition system</span>
//                 </li>
//               </ul>
//             </motion.div>

//             {/* Feature Card 3 */}
//             <motion.div
//               initial={{ opacity: 0, y: 40 }}
//               animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
//               transition={{ duration: 0.6, delay: 0.3 }}
//               className="bg-white rounded-3xl p-8 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300 group hover:shadow-xl"
//             >
//               <div className="p-4 bg-black rounded-2xl w-fit mb-6 group-hover:bg-[#BCE94C] transition-colors">
//                 <Rocket className="w-8 h-8 text-white group-hover:text-black" />
//               </div>
//               <h3 className="text-2xl font-bold text-gray-900 mb-4">All-in-One Platform</h3>
//               <p className="text-gray-600 mb-6">
//                 Everything you need in one place. No more switching between apps for different study materials.
//               </p>
//               <ul className="space-y-3">
//                 <li className="flex items-center gap-3 text-gray-700">
//                   <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
//                   <span>Notes, flashcards & quizzes</span>
//                 </li>
//                 <li className="flex items-center gap-3 text-gray-700">
//                   <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
//                   <span>Interactive mind maps</span>
//                 </li>
//                 <li className="flex items-center gap-3 text-gray-700">
//                   <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
//                   <span>Cheatsheets & summaries</span>
//                 </li>
//               </ul>
//             </motion.div>
//           </div>
//         </div>

//         {/* Testimonials Section */}
//         <div ref={testimonialsRef} className="relative z-10 mx-auto max-w-6xl px-4 mb-32">
//           <motion.div
//             initial={{ opacity: 0, y: 60 }}
//             animate={testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             className="text-center mb-16"
//           >
//             <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
//               Loved by Students & Professionals
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Join thousands of users who transformed their learning experience with sortedd.
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {/* Testimonial 1 */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={testimonialsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
//               transition={{ duration: 0.6, delay: 0.1 }}
//               className="bg-white rounded-3xl p-8 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300"
//             >
//               <div className="flex items-center gap-4 mb-4">
//                 <div className="w-12 h-12 bg-[#BCE94C] rounded-full flex items-center justify-center">
//                   <span className="text-black font-bold">SJ</span>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-900">Sarah Johnson</h4>
//                   <p className="text-gray-500 text-sm">Medical Student</p>
//                 </div>
//               </div>
//               <p className="text-gray-600 italic">
//                 "sortedd helped me cut my study time in half. The AI-generated flashcards are incredibly accurate and saved me hours of manual work."
//               </p>
//             </motion.div>

//             {/* Testimonial 2 */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={testimonialsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
//               transition={{ duration: 0.6, delay: 0.2 }}
//               className="bg-white rounded-3xl p-8 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300"
//             >
//               <div className="flex items-center gap-4 mb-4">
//                 <div className="w-12 h-12 bg-[#BCE94C] rounded-full flex items-center justify-center">
//                   <span className="text-black font-bold">MP</span>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-900">Mike Peterson</h4>
//                   <p className="text-gray-500 text-sm">Software Engineer</p>
//                 </div>
//               </div>
//               <p className="text-gray-600 italic">
//                 "As a professional preparing for certifications, sortedd's quiz feature is a game-changer. The questions are relevant and challenging."
//               </p>
//             </motion.div>

//             {/* Testimonial 3 */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={testimonialsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
//               transition={{ duration: 0.6, delay: 0.3 }}
//               className="bg-white rounded-3xl p-8 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300"
//             >
//               <div className="flex items-center gap-4 mb-4">
//                 <div className="w-12 h-12 bg-[#BCE94C] rounded-full flex items-center justify-center">
//                   <span className="text-black font-bold">EC</span>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-900">Emily Chen</h4>
//                   <p className="text-gray-500 text-sm">University Professor</p>
//                 </div>
//               </div>
//               <p className="text-gray-600 italic">
//                 "I recommend sortedd to all my students. The mind maps help visualize complex topics, making learning more engaging and effective."
//               </p>
//             </motion.div>
//           </div>
//         </div>

//         {/* Final CTA Section */}
//         <div ref={ctaRef} className="relative z-10 mx-auto max-w-4xl px-4 mb-32 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 40 }}
//             animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
//             transition={{ duration: 0.8 }}
//             className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-12 lg:p-16 border-2 border-gray-200"
//           >
//             <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
//               Ready to Transform Your Learning?
//             </h2>
//             <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
//               Join thousands of students and professionals who are already studying smarter with sortedd.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
//               <Link href={'/dashboard'} className="w-full sm:w-auto">
//                 <Button className="w-full sm:w-auto rounded-full bg-black hover:bg-[#BCE94C] hover:text-black text-white px-8 py-6 text-lg font-semibold transition-all duration-300 group shadow-lg">
//                   <Rocket className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
//                   Start Learning Free
//                 </Button>
//               </Link>
//               <Link href={'/create'} className="w-full sm:w-auto">
//                 <Button variant="outline" className="w-full sm:w-auto rounded-full border-2 border-black text-black hover:border-[#BCE94C] hover:text-[#BCE94C] px-8 py-6 text-lg font-semibold transition-all duration-300">
//                   Create Your First Course
//                 </Button>
//               </Link>
//             </div>
//             <p className="text-gray-500 text-sm mt-6">
//               No credit card required • Free forever plan
//             </p>
//           </motion.div>
//         </div>
//       </div>

//       {/* Background Decoration */}
//       <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-10"></div>
//     </div>
//   );
// }

"use client";
import React, { useRef } from "react";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroAnimation } from "@/components/HeroAnimation";
import SplitText from "@/components/SplitText";
import { ArrowRight, Sparkles, BookOpen, Zap, Users, CheckCircle, Rocket, Target, Clock } from 'lucide-react';
import { motion, useInView } from "framer-motion";

export function BackgroundRippleEffectDemo() {
  const featuresRef = useRef(null);
  const featuresInView = useInView(featuresRef, { once: true, margin: "-100px" });

  const testimonialsRef = useRef(null);
  const testimonialsInView = useInView(testimonialsRef, { once: true, margin: "-100px" });

  const ctaRef = useRef(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-100px" });

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-start overflow-hidden bg-white">
      {/* Background Ripple Effect for entire page */}
      <div className="fixed inset-0 z-0">
        <BackgroundRippleEffect />
      </div>
      
      {/* Main Content */}
      <div className="relative z-20 w-full px-4 sm:px-6 lg:px-8 mt-20 lg:mt-40">
        {/* Hero Text */}
        <div className="text-center mb-8 lg:mb-16">
          <h2 className="relative z-10 mx-auto max-w-4xl text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold text-neutral-800">
            <SplitText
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
              Stop Studying Messy. Keep Your Brain{" "}
              <span className="text-[#BCE94C] ml-2">sortedd</span>
            </SplitText>
          </h2>
          
          <p className="relative z-10 mx-auto mt-4 lg:mt-6 max-w-2xl text-base sm:text-lg lg:text-xl text-gray-600 font-light">
            Turn any topic into a complete course with AI in seconds. Flashcards, notes, quizzes, and more - automatically generated.
          </p>

          {/* CTA Button */}
          <div className="relative z-10 mt-8 lg:mt-12">
            <Link href={'/dashboard'}>
              <Button className="rounded-full bg-black hover:bg-[#BCE94C] hover:text-black text-white px-8 py-6 text-base lg:text-lg font-semibold transition-all duration-300 group shadow-lg">
                <Sparkles className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
                Get started for free
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero Animation Section */}
        <div className="relative z-10 mx-auto mt-16 lg:mt-24 max-w-6xl px-4 mb-32">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
            
            {/* Left Content */}
            <div className="flex-1 text-left max-w-lg">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                See it in action
              </h3>
              <p className="text-gray-600 text-lg mb-6">
                Watch how a simple topic transforms into a complete learning experience with multiple study formats.
              </p>
              
              {/* Steps */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#BCE94C] rounded-full flex items-center justify-center text-sm font-bold text-black">1</div>
                  <span className="text-gray-700">Enter your topic</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#BCE94C] rounded-full flex items-center justify-center text-sm font-bold text-black">2</div>
                  <span className="text-gray-700">AI generates course content</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#BCE94C] rounded-full flex items-center justify-center text-sm font-bold text-black">3</div>
                  <span className="text-gray-700">Get multiple study formats</span>
                </div>
              </div>
            </div>

            {/* Right Content - Hero Animation */}
            <div className="flex-1 flex justify-center lg:justify-end">
              <div className="w-full max-w-md lg:max-w-lg">
                <HeroAnimation />
              </div>
            </div>
          </div>
        </div>

        {/* Features Section with Scroll Animation */}
        <div ref={featuresRef} className="relative z-10 mx-auto max-w-7xl px-4 mb-32">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-[#BCE94C]">sortedd</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your learning experience with AI-powered tools designed for modern students and professionals.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300 group hover:shadow-xl cursor-pointer"
            >
              <div className="p-4 bg-black rounded-2xl w-fit mb-6 group-hover:bg-[#BCE94C] transition-colors">
                <Zap className="w-8 h-8 text-white group-hover:text-black" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Lightning Fast</h3>
              <p className="text-gray-600 mb-6">
                Generate complete courses with notes, flashcards, and quizzes in under 60 seconds. No more manual content creation.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
                  <span>Instant course generation</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
                  <span>Multiple formats simultaneously</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
                  <span>24/7 AI assistance</span>
                </li>
              </ul>
            </motion.div>

            {/* Feature Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300 group hover:shadow-xl cursor-pointer"
            >
              <div className="p-4 bg-black rounded-2xl w-fit mb-6 group-hover:bg-[#BCE94C] transition-colors">
                <Target className="w-8 h-8 text-white group-hover:text-black" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Smart Learning</h3>
              <p className="text-gray-600 mb-6">
                Adaptive content that matches your learning style and progress. Track your improvement with detailed analytics.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
                  <span>Personalized difficulty levels</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
                  <span>Progress tracking & analytics</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
                  <span>Spaced repetition system</span>
                </li>
              </ul>
            </motion.div>

            {/* Feature Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300 group hover:shadow-xl cursor-pointer"
            >
              <div className="p-4 bg-black rounded-2xl w-fit mb-6 group-hover:bg-[#BCE94C] transition-colors">
                <Rocket className="w-8 h-8 text-white group-hover:text-black" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">All-in-One Platform</h3>
              <p className="text-gray-600 mb-6">
                Everything you need in one place. No more switching between apps for different study materials.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
                  <span>Notes, flashcards & quizzes</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
                  <span>Interactive mind maps</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-[#BCE94C]" />
                  <span>Cheatsheets & summaries</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div ref={testimonialsRef} className="relative z-10 mx-auto max-w-6xl px-4 mb-32">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={testimonialsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Loved by Students & Professionals
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of users who transformed their learning experience with sortedd.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={testimonialsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#BCE94C] rounded-full flex items-center justify-center">
                  <span className="text-black font-bold">SJ</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Sarah Johnson</h4>
                  <p className="text-gray-500 text-sm">Medical Student</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "sortedd helped me cut my study time in half. The AI-generated flashcards are incredibly accurate and saved me hours of manual work."
              </p>
            </motion.div>

            {/* Testimonial 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={testimonialsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#BCE94C] rounded-full flex items-center justify-center">
                  <span className="text-black font-bold">MP</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Mike Peterson</h4>
                  <p className="text-gray-500 text-sm">Software Engineer</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "As a professional preparing for certifications, sortedd's quiz feature is a game-changer. The questions are relevant and challenging."
              </p>
            </motion.div>

            {/* Testimonial 3 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={testimonialsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#BCE94C] rounded-full flex items-center justify-center">
                  <span className="text-black font-bold">EC</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Emily Chen</h4>
                  <p className="text-gray-500 text-sm">University Professor</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "I recommend sortedd to all my students. The mind maps help visualize complex topics, making learning more engaging and effective."
              </p>
            </motion.div>
          </div>
        </div>

        {/* Final CTA Section */}
        <div ref={ctaRef} className="relative z-10 mx-auto max-w-4xl px-4 mb-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-gray-50/80 to-white/80 backdrop-blur-sm rounded-3xl p-12 lg:p-16 border-2 border-gray-200"
          >
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
              Ready to Transform Your Learning?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of students and professionals who are already studying smarter with sortedd.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href={'/dashboard'} className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto rounded-full bg-black hover:bg-[#BCE94C] hover:text-black text-white px-8 py-6 text-lg font-semibold transition-all duration-300 group shadow-lg">
                  <Rocket className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
                  Start Learning Free
                </Button>
              </Link>
              <Link href={'/create'} className="w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto rounded-full border-2 border-black text-black hover:border-[#BCE94C] hover:text-[#BCE94C] px-8 py-6 text-lg font-semibold transition-all duration-300">
                  Create Your First Course
                </Button>
              </Link>
            </div>
            <p className="text-gray-500 text-sm mt-6">
              No credit card required • Free forever plan
            </p>
          </motion.div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-10"></div>
    </div>
  );
}