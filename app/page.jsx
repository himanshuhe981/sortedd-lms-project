import { Button } from "@/components/ui/button";
import { Skiper28 } from "@/components/ui/skiper-ui/skiper28";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";



export default function Home() {
  return (
    <div >
      <h2>mai hoon bete</h2>
      <Link href={'/dashboard'}><Button>DashBoard</Button></Link>
      <UserButton></UserButton>
      <Skiper28>fhdfhdfhghdf</Skiper28>
    </div>
  );
}
