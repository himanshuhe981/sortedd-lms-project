import { Button } from "@/components/ui/button";
import { Skiper28 } from "@/components/ui/skiper-ui/skiper28";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { NavbarDemo } from "./Utils/navbar";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";




export default function Home() {
  return (
    <div >
      <NavbarDemo></NavbarDemo>
      {/* <BackgroundBeams></BackgroundBeams> */}
    
      <Skiper28></Skiper28>
      <BackgroundRippleEffect></BackgroundRippleEffect>
      
       
  
      <Link href={'/dashboard'}><Button>DashBoard</Button></Link>
      
     
      
    </div>
  );
}
