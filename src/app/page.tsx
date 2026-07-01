import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Properties from "@/components/Properties";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonial from "@/components/Testimonial";
import Team from "@/components/Team";
import CTASection from "@/components/CTASection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <Hero />
      <Marquee />
      <Properties />
      <Stats />
      <Services />
      <About />
      <Testimonial />
      <Team />
      <CTASection />
      <Contact />
      <Footer />
    </>
  );
}
