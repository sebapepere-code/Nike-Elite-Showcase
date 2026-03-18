import { motion } from "framer-motion";

export function Immersive() {
  return (
    <section className="relative w-full h-screen bg-black overflow-hidden flex flex-col">
      {/* Animated Mesh Background elements */}
      <div className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-[50vw] h-[50vw] bg-primary/30 rounded-full blur-[100px] animate-blob" />
        <div className="absolute bottom-1/4 -right-1/4 w-[60vw] h-[60vw] bg-purple-600/20 rounded-full blur-[120px] animate-blob" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-orange-500/20 rounded-full blur-[80px] animate-blob" style={{ animationDelay: "4s" }} />
      </div>

      {/* Overlay noise texture for cinematic feel */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20 pointer-events-none mix-blend-overlay" />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="font-display text-[15vw] md:text-[10vw] leading-[0.8] tracking-tighter"
        >
          YOUR LIMITS ARE<br/>
          <span className="text-transparent text-outline-hover transition-colors duration-700 hover:text-primary">JUST THE</span> BEGINNING.
        </motion.h2>

        <motion.button 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="mt-16 bg-primary text-white font-display text-3xl px-12 py-6 uppercase tracking-wider hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(255,69,0,0.4)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)]"
        >
          Shop The Collection
        </motion.button>
      </div>

      {/* Simple Footer */}
      <footer className="relative z-20 w-full py-8 border-t border-white/10 mt-auto">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <svg width="40" height="40" viewBox="0 0 45 45" className="fill-white">
              <path d="M11.64 35.85c-1.63-1.35-2.95-3.23-3.39-5.46-.62-3.08.35-5.91 2.5-8.06 1.7-1.7 4.12-2.69 6.62-2.69 1.61 0 3.32.36 4.74 1.07.54.27.99.63 1.34.99-.27-.18-.63-.36-.99-.45-1.97-.54-4.03-.36-5.82.54-1.7 8.06-3.05 2.24-3.68 4.03-.54 1.52-.45 3.14.27 4.57.63 1.35 1.7 2.42 3.05 3.05 1.88.81 4.03.9 6.09.45 3.05-.72 5.73-2.51 7.88-4.75 3.23-3.4 5.56-7.61 6.81-12.18.36-1.43.72-2.96.9-4.48.09-.81.18-1.61.18-2.42 0-.27 0-.63-.09-.9 0-.09 0-.18-.09-.27v-.09s0 .09.09.18c.36 1.08.63 2.15.81 3.31.45 2.78.27 5.64-.45 8.33-1.08 3.94-3.14 7.52-5.91 10.57-2.33 2.51-5.2 4.48-8.33 5.64-2.33.9-4.84 1.17-7.26.72-2.42-.36-4.66-1.34-6.54-2.87z" />
            </svg>
            <span className="text-sm font-sans font-medium text-white/50">&copy; {new Date().getFullYear()} Nike, Inc. All Rights Reserved</span>
          </div>
          <div className="flex gap-6 text-sm font-sans font-medium text-white/50">
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </section>
  );
}
