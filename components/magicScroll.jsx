"use client";

import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import React, { useRef, useState, useEffect } from "react";
import { 
  Zap, 
  Brain, 
  Sparkles, 
  Target, 
  ArrowDown,
  TrendingUp,
  BookOpen,
  CheckCircle
} from 'lucide-react';
import { cn } from "@/lib/utils";

const MagicScrollReveal = () => {
  const containerRef = useRef(null);
  const [activeSection, setActiveSection] = useState(0);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Proper section transitions - each section replaces the previous one
  const section1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.25], [0, 1, 0]);
  const section1Y = useTransform(scrollYProgress, [0, 0.15, 0.25], [100, 0, -100]);
  
  const section2Opacity = useTransform(scrollYProgress, [0.15, 0.25, 0.35, 0.45], [0, 1, 1, 0]);
  const section2Y = useTransform(scrollYProgress, [0.15, 0.25, 0.35, 0.45], [100, 0, 0, -100]);
  
  const section3Opacity = useTransform(scrollYProgress, [0.35, 0.45, 0.65, 0.7], [0, 1, 1, 0]);
  const section3Y = useTransform(scrollYProgress, [0.35, 0.45, 0.65, 0.7], [100, 0, 0, -100]);
  
  const section4Opacity = useTransform(scrollYProgress, [0.65, 0.7, 0.85, 0.9], [0, 1, 1, 0]);
  const section4Y = useTransform(scrollYProgress, [0.65, 0.7, 0.85, 0.9], [100, 0, 0, -100]);
  
  const section5Opacity = useTransform(scrollYProgress, [0.85, 0.9, 1], [0, 1, 1]);
  const section5Y = useTransform(scrollYProgress, [0.85, 0.9], [100, 0]);

  // Track active section for timeline
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest < 0.2) setActiveSection(0);
      else if (latest < 0.4) setActiveSection(1);
      else if (latest < 0.65) setActiveSection(2);
      else if (latest < 0.85) setActiveSection(3);
      else setActiveSection(4);
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  // Timeline data
  const timelineSteps = [
    { step: 1, title: "Enter Topic", description: "Tell us what you want to learn", icon: BookOpen },
    { step: 2, title: "AI Analysis", description: "Our AI understands your needs", icon: Brain },
    { step: 3, title: "Content Generation", description: "Multiple formats created instantly", icon: Zap },
    { step: 4, title: "Interactive Learning", description: "Engage with your materials", icon: Target },
    { step: 5, title: "Mastery Achieved", description: "Track progress and improve", icon: CheckCircle },
  ];

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative min-h-[500vh] w-full bg-white",
        "[background-size:20px_20px]",
        "[background-image:radial-gradient(#e5e5e5_1px,transparent_1px)]"
      )}
    >
      {/* Fixed Timeline Indicator */}
      <div className="fixed left-8 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
        <div className="flex flex-col items-center space-y-4">
          {timelineSteps.map((step, index) => (
            <motion.div
              key={step.step}
              className="flex items-center space-x-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ 
                opacity: activeSection === index ? 1 : activeSection > index ? 0.7 : 0.3,
                x: 0 
              }}
              transition={{ delay: index * 0.1 }}
            >
              <motion.div
                className={cn(
                  "w-3 h-3 rounded-full border-2 transition-all duration-300",
                  activeSection === index 
                    ? "bg-[#BCE94C] border-[#BCE94C] scale-125" 
                    : activeSection > index
                    ? "bg-[#BCE94C] border-[#BCE94C] opacity-60"
                    : "bg-white border-gray-300"
                )}
              />
              <motion.div
                className={cn(
                  "text-sm font-medium transition-all duration-300 whitespace-nowrap",
                  activeSection === index 
                    ? "text-gray-900 scale-105" 
                    : activeSection > index
                    ? "text-gray-700"
                    : "text-gray-400"
                )}
              >
                {step.title}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Sticky Container with navbar offset */}
      <div className="sticky top-20 h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          {/* Section 1: Hero - Fades out when section 2 comes in */}
          <motion.div
            style={{ 
              opacity: section1Opacity,
              y: section1Y
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="text-center w-full">
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 bg-black rounded-full text-white text-sm font-medium mb-8"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring" }}
              >
                <Zap className="w-4 h-4" />
                AI-Powered Learning Revolution
              </motion.div>
              
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-gray-900 leading-tight mb-6">
                Study Smarter.
                <br />
                <span className="text-[#BCE94C]">Achieve More.</span>
              </h1>
              
              <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                Transform any topic into an engaging learning experience in seconds
              </p>

              {/* Animated Hero Visualization */}
              <div className="max-w-2xl mx-auto mt-12">
                <AnimatedLearningFlow />
              </div>
            </div>
          </motion.div>

          {/* Section 2: Stats - Replaces section 1 completely */}
          <motion.div
            style={{ 
              opacity: section2Opacity,
              y: section2Y
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="text-center w-full">
              <motion.h2 
                className="text-3xl font-bold text-gray-800 mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                Why Learners Love <span className="text-[#BCE94C]">sortedd</span>
              </motion.h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                {[
                  { icon: Brain, value: "10x", label: "Faster Learning", color: "bg-[#BCE94C]", progress: 90 },
                  { icon: Target, value: "100%", label: "More Retention", color: "bg-black", progress: 100 },
                  { icon: TrendingUp, value: "∞", label: "Possibilities", color: "bg-[#BCE94C]", progress: 85 },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.05, borderColor: "#BCE94C" }}
                  >
                    <div className={`w-16 h-16 ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 mb-2">{stat.value}</h3>
                    <p className="text-gray-600 font-medium mb-4">{stat.label}</p>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        className="bg-[#BCE94C] h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${stat.progress}%` }}
                        transition={{ delay: 0.8 + index * 0.2, duration: 1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Section 3: Features - Replaces section 2 completely */}
          <motion.div
            style={{ 
              opacity: section3Opacity,
              y: section3Y
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="text-center w-full">
              <motion.h2 
                className="text-3xl font-bold text-gray-800 mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Everything You Need to Succeed
              </motion.h2>
              
              <div className="max-w-6xl mx-auto">
                <InteractiveFeatureGrid />
              </div>
            </div>
          </motion.div>

          {/* Section 4: Stats Visualization - Replaces section 3 completely */}
          <motion.div
            style={{ 
              opacity: section4Opacity,
              y: section4Y
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="text-center w-full">
              <motion.h2 
                className="text-3xl font-bold text-gray-800 mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Real Results, Real Impact
              </motion.h2>
              
              <div className="max-w-4xl mx-auto">
                <DynamicStatsVisualization />
              </div>
            </div>
          </motion.div>

          {/* Section 5: Final CTA - Replaces section 4 completely */}
          <motion.div
            style={{ 
              opacity: section5Opacity,
              y: section5Y
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="text-center w-full">
              <motion.div
                className="inline-flex items-center gap-3 px-6 py-3 bg-black rounded-full text-white font-semibold mb-8 group hover:bg-[#BCE94C] hover:text-black transition-all duration-300"
                whileHover={{ scale: 1.05 }}
              >
                <Sparkles className="w-5 h-5 group-hover:rotate-180 transition-transform duration-300" />
                The Future of Learning is Here
              </motion.div>
              
              <motion.h2 
                className="text-5xl sm:text-7xl lg:text-8xl font-black text-gray-900 mb-6"
                animate={{
                  background: [
                    "linear-gradient(45deg, #000, #374151)",
                    "linear-gradient(45deg, #BCE94C, #a8df32)",
                    "linear-gradient(45deg, #000, #374151)",
                  ],
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                sortedd
              </motion.h2>
              
              <motion.p 
                className="text-xl text-gray-600 max-w-2xl mx-auto mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Where brilliant minds get organized
              </motion.p>

              <motion.div
                className="inline-flex items-center gap-2 text-sm text-gray-500"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <CheckCircle className="w-4 h-4 text-[#BCE94C]" />
                Ready to transform your learning journey
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-gray-600"
        >
          <ArrowDown className="w-6 h-6" />
          <span className="text-sm uppercase tracking-widest font-medium">
            {activeSection < 4 ? `Section ${activeSection + 1} of 5` : "Journey complete!"}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
};

// Animated Learning Flow Component
const AnimatedLearningFlow = () => {
  const [step, setStep] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2000);
    
    return () => clearInterval(interval);
  }, []);

  const steps = [
    { icon: "💡", text: "Input Topic", color: "from-blue-500 to-cyan-500" },
    { icon: "⚡", text: "AI Processing", color: "from-purple-500 to-pink-500" },
    { icon: "📚", text: "Content Ready", color: "from-green-500 to-emerald-500" },
    { icon: "🎯", text: "Learn & Master", color: "from-orange-500 to-red-500" },
  ];

  return (
    <div className="flex items-center justify-center space-x-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-gray-200">
      {steps.map((s, index) => (
        <motion.div
          key={index}
          className="flex flex-col items-center space-y-2"
          animate={{
            scale: step === index ? 1.2 : 1,
            opacity: step === index ? 1 : 0.6,
          }}
          transition={{ duration: 0.5 }}
        >
          <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${s.color} flex items-center justify-center text-white text-lg shadow-lg`}>
            {s.icon}
          </div>
          <span className="text-sm font-medium text-gray-700">{s.text}</span>
          {step === index && (
            <motion.div
              className="w-2 h-2 bg-[#BCE94C] rounded-full"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
};

// Interactive Feature Grid
const InteractiveFeatureGrid = () => {
  const features = [
    { icon: "📝", title: "Smart Notes", desc: "AI-generated comprehensive notes", color: "hover:border-blue-500" },
    { icon: "🎴", title: "AI Flashcards", desc: "Spaced repetition optimized", color: "hover:border-green-500" },
    { icon: "❓", title: "Adaptive Quizzes", desc: "Personalized difficulty", color: "hover:border-purple-500" },
    { icon: "🗺️", title: "Visual Mindmaps", desc: "Connect concepts visually", color: "hover:border-orange-500" },
    { icon: "📊", title: "Progress Analytics", desc: "Track your learning journey", color: "hover:border-red-500" },
    { icon: "🚀", title: "Quick Reviews", desc: "Rapid knowledge checks", color: "hover:border-cyan-500" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, index) => (
        <motion.div
          key={feature.title}
          className={`bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg transition-all duration-300 group cursor-pointer ${feature.color}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ 
            y: -8,
            scale: 1.02
          }}
        >
          <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
          <h3 className="font-bold text-gray-900 mb-3 text-lg group-hover:text-[#BCE94C] transition-colors">{feature.title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
        </motion.div>
      ))}
    </div>
  );
};

// Dynamic Stats Visualization
const DynamicStatsVisualization = () => {
  const stats = [
    { label: "Time Saved", value: 87, suffix: "%", color: "bg-[#BCE94C]" },
    { label: "Retention Rate", value: 94, suffix: "%", color: "bg-blue-500" },
    { label: "User Satisfaction", value: 96, suffix: "%", color: "bg-purple-500" },
    { label: "Learning Speed", value: 3.2, suffix: "x", color: "bg-orange-500" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          className="text-center bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.2 }}
        >
          <div className="relative h-32 flex items-center justify-center mb-4">
            <motion.div
              className={`absolute w-20 h-20 ${stat.color} rounded-full opacity-20`}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
            />
            <motion.div
              className="text-3xl font-black text-gray-900"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.3, type: "spring" }}
            >
              {stat.value}{stat.suffix}
            </motion.div>
          </div>
          <p className="text-gray-600 font-medium text-sm">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
};

export { MagicScrollReveal };