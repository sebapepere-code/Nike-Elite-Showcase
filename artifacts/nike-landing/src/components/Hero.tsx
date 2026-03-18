import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function Hero() {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 500], [0, 150]);
  const yShoe = useTransform(scrollY, [0, 500], [0, -50]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const swooshPath = "M11.64 35.85c-1.63-1.35-2.95-3.23-3.39-5.46-.62-3.08.35-5.91 2.5-8.06 1.7-1.7 4.12-2.69 6.62-2.69 1.61 0 3.32.36 4.74 1.07.54.27.99.63 1.34.99-.27-.18-.63-.36-.99-.45-1.97-.54-4.03-.36-5.82.54-1.7 8.06-3.05 2.24-3.68 4.03-.54 1.52-.45 3.14.27 4.57.63 1.35 1.7 2.42 3.05 3.05 1.88.81 4.03.9 6.09.45 3.05-.72 5.73-2.51 7.88-4.75 3.23-3.4 5.56-7.61 6.81-12.18.36-1.43.72-2.96.9-4.48.09-.81.18-1.61.18-2.42 0-.27 0-.63-.09-.9 0-.09 0-.18-.09-.27v-.09s0 .09.09.18c.36 1.08.63 2.15.81 3.31.45 2.78.27 5.64-.45 8.33-1.08 3.94-3.14 7.52-5.91 10.57-2.33 2.51-5.2 4.48-8.33 5.64-2.33.9-4.84 1.17-7.26.72-2.42-.36-4.66-1.34-6.54-2.87z";

  const handleScrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <section id="men" className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Giant Swoosh */}
      <motion.div 
        style={{ y: yText }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]"
      >
        <svg viewBox="0 0 45 45" className="w-[120vw] h-[120vw] fill-white transform -rotate-12">
          <path d={swooshPath} />
        </svg>
      </motion.div>

      {/* Dramatic Glowing Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-primary/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] max-w-[400px] max-h-[400px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 h-full flex flex-col lg:flex-row items-center justify-between">
        
        {/* Left Typography */}
        <motion.div 
          style={{ y: yText, opacity }}
          className="w-full lg:w-1/2 flex flex-col items-start z-20 mt-20 lg:mt-0"
        >
          <div className="overflow-hidden">
            <motion.h1 
              initial={{ y: 150 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
              className="text-[18vw] lg:text-[12vw] leading-[0.8] text-white"
            >
              JUST
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-6">
            <motion.h1 
              initial={{ y: 150 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
              className="text-[18vw] lg:text-[12vw] leading-[0.8] text-transparent text-outline"
            >
              DO IT.
            </motion.h1>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col gap-8"
          >
            <p className="text-white/60 font-sans text-lg md:text-xl max-w-md border-l-2 border-primary pl-4 uppercase tracking-widest font-semibold">
              Built for those who never stop. <br/> The future of speed is here.
            </p>
            
            <button 
              onClick={handleScrollDown}
              className="group relative px-8 py-4 bg-white text-black font-display text-2xl overflow-hidden rounded-sm hover:scale-105 transition-all duration-300 self-start"
            >
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">Explore Now</span>
              <div className="absolute inset-0 h-full w-0 bg-primary group-hover:w-full transition-all duration-300 ease-out z-0" />
            </button>
          </motion.div>
        </motion.div>

        {/* Right Floating Sneaker Display */}
        <motion.div 
          style={{ y: yShoe }}
          className="w-full lg:w-1/2 h-full flex justify-center items-center relative perspective-1000 mt-10 lg:mt-0"
        >
          {/* Main floating container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
            className="relative w-full max-w-md aspect-square transform-style-3d"
          >
            <motion.div
              animate={{ y: [-15, 15, -15], rotateZ: [-2, 2, -2] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="w-full h-full relative"
            >
              {/* Premium abstract card background representing the shoe */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-primary via-orange-600 to-black p-[2px] shadow-2xl shadow-primary/40">
                <div className="absolute inset-0 bg-black/60 rounded-full backdrop-blur-3xl" />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  {/* Abstract shoe silhouette using SVG */}
                  <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl fill-white rotate-[-15deg]">
                    <path d="M85.4,61.9c-2.4-1.3-5-2.2-7.8-2.6c-4.4-0.6-8.5-0.1-12.4,1.4c-2.3,0.9-4.5,2.1-6.5,3.6c-1.3,0.9-2.5,2-3.6,3.1c-1.1-1-2.3-2-3.6-2.9c-3.1-2.5-6.6-4.5-10.4-5.8c-2.8-1-5.7-1.6-8.7-1.7c-5.8-0.2-11.4,1.1-16.5,3.8c-2.9,1.5-5.5,3.4-7.8,5.7c-1.5,1.5-2.9,3.1-4,4.9c-1,1.6-1.8,3.4-2.4,5.2c-0.5,1.7-0.8,3.5-0.9,5.3c0,0.8,0,1.6,0.1,2.3c0.2,2.8,1.2,5.4,2.8,7.6c1.6,2.2,3.9,3.9,6.5,4.9c2.4,0.9,5,1.3,7.6,1.2c5-0.3,9.7-2.1,13.7-5c2.9-2.1,5.4-4.8,7.3-7.9c1.4-2.3,2.5-4.8,3.2-7.5c0.6-2.3,1-4.7,1-7.1v-0.7c0.2-1.9,0.7-3.7,1.4-5.4c0.8-1.9,1.8-3.7,3-5.3c1.3-1.6,2.8-3.1,4.4-4.4c2.2-1.7,4.7-3.1,7.4-4c2.5-0.9,5.2-1.4,7.9-1.5c4-0.1,7.9,0.7,11.5,2.3c3,1.3,5.7,3.1,8,5.3c1.7,1.7,3.2,3.6,4.3,5.7c0.9,1.8,1.6,3.8,2,5.8c0.4,2,0.5,4.1,0.4,6.2c-0.2,3.3-1.1,6.5-2.6,9.4c-1.6,3.1-3.8,5.8-6.5,8c-3.1,2.5-6.7,4.3-10.6,5.3c-2.7,0.7-5.5,1-8.3,0.9l-23.7,21.5l1.6-11.2c8.8-1.5,16.8-5.8,22.8-12.3c4.7-5.1,7.9-11.5,9-18.4C88.6,71.2,87.6,66.2,85.4,61.9z" />
                  </svg>
                </div>
              </div>
              
              {/* Floating tech elements */}
              <div className="absolute top-[20%] right-[10%] w-16 h-16 rounded-full border border-primary/50 flex items-center justify-center text-xs font-display text-primary animate-[spin_10s_linear_infinite]">
                AIR
              </div>
              <div className="absolute bottom-[25%] left-[5%] glass-panel px-4 py-2 rounded-sm transform -rotate-12">
                <span className="font-display text-xl tracking-widest">PRO.X</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 cursor-pointer hover:text-white transition-colors duration-300"
        onClick={handleScrollDown}
      >
        <span className="text-xs uppercase tracking-widest font-semibold">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
