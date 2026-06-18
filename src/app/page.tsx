import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Mission } from "@/components/Mission";
import { Navbar } from "@/components/Navbar";
import { Services } from "@/components/Services";
import { Vision } from "@/components/Vision";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Mission />
        <Vision />
        <Services />
        <Footer />
      </main>
    </>
  );
}
