import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Platform from "@/components/Platform";
import Tools from "@/components/Tools";
import Stats from "@/components/Stats";
import Security from "@/components/Security";
import Steps from "@/components/Steps";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Background />
      <Navbar />
      <Hero />
      <Marquee />
      <Platform />
      <Tools />
      <Stats />
      <Security />
      <Steps />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
