import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import nikeShoxImg from "@assets/image_1773874121970.png";
import nikeLogoImg from "@assets/002-nike-logos-swoosh-white-removebg-preview_1773874260749.png";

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
  life: number;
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
      vy: -(0.8 + Math.random() * 1.6),
      size: 0.5 + Math.random() * 2.2,
      opacity: 0,
      maxOpacity: 0.25 + Math.random() * 0.45,
      hue: Math.random() * 22,
      life: 0,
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
        e.vx += (Math.random() - 0.5) * 0.08;
        e.life += 1;

        const progress = 1 - e.y / canvas.height;

        if (progress < 0.15) {
          e.opacity = Math.min(e.maxOpacity, e.opacity + 0.015);
        } else if (progress > 0.72) {
          e.opacity = Math.max(0, e.opacity - 0.018);
        }

        if (e.y < -10) {
          embers[i] = createEmber();
          continue;
        }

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
      {/* Background Giant Swoosh — low opacity, using official PNG */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <img
          src={nikeLogoImg}
          alt=""
          className="absolute w-[150vw] max-w-none mix-blend-screen"
          style={{ opacity: 0.045, transform: "rotate(-8deg) translateY(10%)" }}
        />
      </div>

      {/* Deep red ambient glow — right side (shoe area) */}
      <div
        className="absolute top-1/2 right-[10%] -translate-y-1/2 rounded-full blur-[120px] pointer-events-none"
        style={{
          width: "55vw",
          height: "55vw",
          maxWidth: "680px",
          maxHeight: "680px",
          background: "radial-gradient(circle, rgba(180,0,0,0.22) 0%, transparent 70%)",
        }}
      />
      {/* Subtle left glow */}
      <div
        className="absolute top-1/2 left-[5%] -translate-y-1/2 rounded-full blur-[100px] pointer-events-none"
        style={{
          width: "30vw",
          height: "30vw",
          maxWidth: "320px",
          maxHeight: "320px",
          background: "radial-gradient(circle, rgba(140,0,0,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Ember particles canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 5 }}
      />

      <div className="container relative mx-auto px-6 h-full flex flex-col lg:flex-row items-center justify-between" style={{ zIndex: 10 }}>

        {/* Left — Typography */}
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

        {/* Right — Shoe Image */}
        <div className="w-full lg:w-1/2 h-full flex justify-center items-center relative mt-10 lg:mt-0">
          <motion.div
            initial={{ y: -280, opacity: 0 }}
            animate={!loading ? { y: 0, opacity: 1 } : { y: -280, opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1], delay: delay }}
            className="relative w-full max-w-lg"
          >
            <motion.img
              src={nikeShoxImg}
              alt="Nike Shox TL"
              animate={{ y: [-12, 12, -12] }}
              transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
              className="w-full h-auto object-contain select-none"
              style={{
                maskImage:
                  "radial-gradient(ellipse 88% 88% at center, black 38%, transparent 78%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 88% 88% at center, black 38%, transparent 78%)",
                filter:
                  "drop-shadow(0 0 35px rgba(190,0,0,0.55)) drop-shadow(0 0 70px rgba(190,0,0,0.25))",
              }}
            />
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
