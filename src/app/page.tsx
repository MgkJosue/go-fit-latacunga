import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Benefits from "@/components/sections/Benefits";
import Schedule from "@/components/sections/Schedule";
import Memberships from "@/components/sections/Memberships";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import CtaBanner from "@/components/sections/CtaBanner";
import Locations from "@/components/sections/Locations";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Schedule />
        <Memberships />
        <Gallery />
        <CtaBanner />
        <Testimonials />
        <Locations />
      </main>
      <Footer />
    </>
  );
}
