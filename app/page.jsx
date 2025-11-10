"use client";
import { Skiper28 } from "@/components/ui/skiper-ui/skiper28";
import { NavbarDemo } from "./Utils/navbar";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import Footer from "@/components/ui/my_componets/footer";
import ReactLenis from "lenis/react";
import { BackgroundRippleEffectDemo } from "./Utils/rippleBackground";

export default function Home() {
  return (
    
    <div className="">
  
      <BackgroundRippleEffectDemo></BackgroundRippleEffectDemo>
        <ReactLenis root>
        <NavbarDemo />
        <Skiper28 />
        <Footer />
      </ReactLenis>
    </div>
  );
}
