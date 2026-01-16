import Image from "next/image";

import HomeHero from '@/components/HomeHero';
import  Section2  from "@/components/sections/Section2";
import  Section1  from "@/components/sections/Section1";
import  Section3 from "@/components/sections/Section3";
import Footer from '../components/Footer';
import CartPage from "./cart/page";

export default function Home() {
  return (
   <div>
    <HomeHero />
    <Section2 />
    <Section1 />
    <Section3 />
     <Footer />
     <CartPage/>
             
   </div>
  );
}
