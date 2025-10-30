import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";



export default function Home() {
  return (
    <div >
      <h2>mai hoon bete</h2>
      <Button>hello ji</Button>
      <UserButton></UserButton>
    </div>
  );
}
