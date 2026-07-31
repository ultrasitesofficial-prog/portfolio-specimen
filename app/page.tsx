import Hero from "@/components/sections/Hero";
import Band from "@/components/sections/Band";
import Work from "@/components/sections/Work";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Studio from "@/components/sections/Studio";
import Voices from "@/components/sections/Voices";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Band />
      <Work />
      <Services />
      <Process />
      <Studio />
      <Voices />
      <Faq />
      <Contact />
    </>
  );
}
