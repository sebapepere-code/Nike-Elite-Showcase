import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { VideoComponents } from "@/components/VideoComponents";
import { Catalog } from "@/components/Catalog";
import { Immersive } from "@/components/Immersive";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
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
        <Hero loading={loading} />
        <VideoComponents />
        <Catalog />
        <Immersive />
      </main>
    </div>
  );
}
