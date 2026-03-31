import Navbar from "@/components/Navbar";
import SectionThree from "@/components/SectionThree";
import SectionTwo from "@/components/SectionTwo";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
    <Navbar/>

    <SectionTwo/>
    <SectionThree/>
    </div>
  );
}
