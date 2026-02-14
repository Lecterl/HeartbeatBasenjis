import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Puppies from "@/components/sections/Puppies";
import OurDogs from "@/components/sections/OurDogs";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Puppies />
        <OurDogs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
