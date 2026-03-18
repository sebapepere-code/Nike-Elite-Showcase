import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import nikeShoxImg from "@assets/download_1773876466362.png";

interface HeroProps {
  loading: boolean;
}

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  maxOpacity: number;
  hue: number;
}

export function Hero({ loading }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const NUM_EMBERS = 65;
    const embers: Ember[] = [];

    const createEmber = (startFull?: boolean): Ember => ({
      x: Math.random() * canvas.width,
      y: startFull ? Math.random() * canvas.height : canvas.height + 10,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -(0.7 + Math.random() * 1.6),
      size: 0.5 + Math.random() * 2.2,
      opacity: 0,
      maxOpacity: 0.22 + Math.random() * 0.42,
      hue: Math.random() * 22,
    });

    for (let i = 0; i < NUM_EMBERS; i++) {
      embers.push(createEmber(true));
    }

    let animId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.x += e.vx;
        e.y += e.vy;
        e.vx += (Math.random() - 0.5) * 0.07;
        const progress = 1 - e.y / canvas.height;
        if (progress < 0.15) {
          e.opacity = Math.min(e.maxOpacity, e.opacity + 0.014);
        } else if (progress > 0.7) {
          e.opacity = Math.max(0, e.opacity - 0.018);
        }
        if (e.y < -10) { embers[i] = createEmber(); continue; }
        ctx.save();
        ctx.globalAlpha = e.opacity;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${e.hue}, 100%, 62%)`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = `hsl(${e.hue}, 100%, 62%)`;
        ctx.fill();
        ctx.restore();
      }
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleScrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  const delay = !loading ? 0.8 : 0;

  return (
    <section
      id="men"
      className="relative w-full h-screen flex items-center overflow-hidden pt-20"
    >
      {/* ── Deep red gradient blobs — no logo silhouette ── */}

      {/* Top-right main glow */}
      <div
        className="absolute pointer-events-none rounded-full blur-[130px]"
        style={{
          width: "60vw", height: "60vw",
          maxWidth: "720px", maxHeight: "720px",
          top: "-10%", right: "-5%",
          background: "radial-gradient(circle, rgba(185,0,0,0.28) 0%, transparent 68%)",
        }}
      />
      {/* Center-right secondary glow */}
      <div
        className="absolute pointer-events-none rounded-full blur-[110px]"
        style={{
          width: "45vw", height: "45vw",
          maxWidth: "560px", maxHeight: "560px",
          top: "30%", right: "5%",
          background: "radial-gradient(circle, rgba(155,0,0,0.20) 0%, transparent 65%)",
        }}
      />
      {/* Bottom-left accent glow */}
      <div
        className="absolute pointer-events-none rounded-full blur-[100px]"
        style={{
          width: "35vw", height: "35vw",
          maxWidth: "400px", maxHeight: "400px",
          bottom: "5%", left: "2%",
          background: "radial-gradient(circle, rgba(120,0,0,0.14) 0%, transparent 70%)",
        }}
      />
      {/* Center subtle haze */}
      <div
        className="absolute pointer-events-none rounded-full blur-[160px]"
        style={{
          width: "50vw", height: "50vw",
          maxWidth: "600px", maxHeight: "600px",
          top: "20%", left: "25%",
          background: "radial-gradient(circle, rgba(100,0,0,0.10) 0%, transparent 70%)",
        }}
      />

      {/* Ember particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 5 }}
      />

      <div
        className="container relative mx-auto px-6 h-full flex flex-col lg:flex-row items-center justify-between"
        style={{ zIndex: 10 }}
      >
        {/* ── Left — Typography ── */}
        <div className="w-full lg:w-1/2 flex flex-col items-start z-20 mt-16 lg:mt-0">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 150, opacity: 0 }}
              animate={!loading ? { y: 0, opacity: 1 } : { y: 150, opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: delay + 0.1 }}
              className="text-[18vw] lg:text-[11vw] leading-[0.85] text-white"
            >
              NIKE
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-8">
            <motion.h1
              initial={{ y: 150, opacity: 0 }}
              animate={!loading ? { y: 0, opacity: 1 } : { y: 150, opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: delay + 0.22 }}
              className="text-[18vw] lg:text-[11vw] leading-[0.85] text-transparent text-outline"
            >
              SHOX TL
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={!loading ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: delay + 0.42 }}
            className="flex flex-col gap-8"
          >
            <p className="text-white/60 font-sans text-base md:text-lg max-w-sm border-l-2 border-primary pl-4 uppercase tracking-widest font-semibold">
              Tecnología Shox de columna.<br />
              Potencia en cada impacto.
            </p>

            <button
              onClick={handleScrollDown}
              className="group relative px-8 py-4 bg-white text-black font-display text-2xl overflow-hidden rounded-sm hover:scale-105 transition-all duration-300 self-start"
            >
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                Explorar Ahora
              </span>
              <div className="absolute inset-0 h-full w-0 bg-primary group-hover:w-full transition-all duration-300 ease-out z-0" />
            </button>
          </motion.div>
        </div>

        {/* ── Right — Shoe with diagonal entry + tilt + float ── */}
        <div className="w-full lg:w-1/2 h-full flex justify-center items-center relative mt-10 lg:mt-0">
          {/* Entrance: diagonal from top-right */}
          <motion.div
            initial={{ x: 120, y: -200, opacity: 0 }}
            animate={!loading ? { x: 0, y: 0, opacity: 1 } : { x: 120, y: -200, opacity: 0 }}
            transition={{ duration: 1.6, ease: [0.33, 1, 0.68, 1], delay: delay }}
            className="relative w-full max-w-lg"
          >
            {/* Permanent tilt: shoe faces slightly downward at ~-14° */}
            <div style={{ transform: "rotate(-14deg)" }}>
              {/* Float animation: gentle suspension */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
              >
                <img
                  src={nikeShoxImg}
                  alt="Nike Shox TL"
                  className="w-full h-auto object-contain select-none"
                  style={{
                    filter:
                      "drop-shadow(0 0 30px rgba(190,0,0,0.6)) drop-shadow(0 0 65px rgba(190,0,0,0.28)) drop-shadow(0 20px 40px rgba(0,0,0,0.5))",
                  }}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={!loading ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: delay + 0.9, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 cursor-pointer hover:text-white transition-colors duration-300"
        style={{ zIndex: 10 }}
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
