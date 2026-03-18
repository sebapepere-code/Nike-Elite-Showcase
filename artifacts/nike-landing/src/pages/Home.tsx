import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Philosophy } from "@/components/Philosophy";
import { Catalog } from "@/components/Catalog";
import { Immersive } from "@/components/Immersive";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hide preloader after 2.5 seconds as requested
    const timer = setTimeout(() => {
      setLoading(false);
      // Ensure we start at the top
      window.scrollTo(0, 0);
    }, 2500);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen selection:bg-primary selection:text-white">
      <AnimatePresence mode="wait">
        {loading && <Preloader />}
      </AnimatePresence>

      <Navbar />
      
      <main>
        <Hero />
        <Philosophy />
        <Catalog />
        <Immersive />
      </main>
    </div>
  );
}
