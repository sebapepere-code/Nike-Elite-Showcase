import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import videoSrc from "@assets/AI_video_prompt_202603181941_1773874131673.mp4";

const COMPONENTS = [
  {
    name: "Shox Column TL",
    desc: "Columnas hidráulicas en el talón que absorben el impacto y devuelven energía propulsiva en cada zancada.",
    lineWidth: "3.5rem",
  },
  {
    name: "Placa de Carbono",
    desc: "Placa de fibra de carbono de longitud completa que maximiza el retorno de energía y la propulsión.",
    lineWidth: "2.5rem",
  },
  {
    name: "Sistema de Contrafuerte",
    desc: "Contrafuerte interno de alta densidad para soporte lateral y estabilidad estructural avanzada.",
    lineWidth: "4rem",
  },
  {
    name: "Entresuela Foam Premium",
    desc: "Espuma de nueva generación que combina ligereza extrema con amortiguación duradera y responsiva.",
    lineWidth: "2rem",
  },
];

export function VideoComponents() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const videoEnded = scrollProgress >= 0.95;

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const totalScrollable = sectionRef.current.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const applyTime = () => {
      if (video.duration) {
        video.currentTime = scrollProgress * video.duration;
      }
    };

    if (video.readyState >= 2) {
      applyTime();
    } else {
      video.addEventListener("loadeddata", applyTime, { once: true });
    }
  }, [scrollProgress]);

  return (
    <section
      id="women"
      ref={sectionRef}
      className="relative"
      style={{ minHeight: "300vh" }}
    >
      {/* Sticky viewport */}
      <div
        className="sticky top-0 h-screen overflow-hidden flex flex-col"
        style={{
          background:
            "linear-gradient(115deg, #0a0a0a 52%, rgba(100, 0, 0, 0.2) 100%)",
        }}
      >
        {/* Subtle tech grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,0,0,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,0,0.022) 1px, transparent 1px)",
            backgroundSize: "90px 90px",
          }}
        />

        {/* Red accent line — top edge */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center py-14">

          {/* Section title */}
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center font-display text-3xl md:text-5xl lg:text-6xl text-white tracking-widest mb-10 lg:mb-12"
          >
            Componentes del último modelo
          </motion.h2>

          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">

            {/* ── Left — scroll-driven video ── */}
            <div className="w-full lg:w-1/2 flex flex-col items-center gap-4">
              <div
                className="relative w-full max-w-md rounded-xl overflow-hidden border border-red-900/25"
                style={{
                  boxShadow:
                    "0 0 60px rgba(160,0,0,0.18), 0 0 120px rgba(160,0,0,0.07)",
                }}
              >
                <video
                  ref={videoRef}
                  src={videoSrc}
                  muted
                  playsInline
                  preload="auto"
                  className="w-full h-auto block"
                />
                {/* Inset glow */}
                <div
                  className="absolute inset-0 rounded-xl pointer-events-none"
                  style={{ boxShadow: "inset 0 0 50px rgba(160,0,0,0.10)" }}
                />
              </div>

              {/* Progress bar */}
              <div className="w-full max-w-md">
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/30 mb-1 font-sans">
                  <span>Progreso</span>
                  <span>{Math.round(scrollProgress * 100)}%</span>
                </div>
                <div className="h-[1px] w-full bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-75"
                    style={{ width: `${scrollProgress * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* ── Right — callout-line indicators ── */}
            <div className="w-full lg:w-1/2 flex flex-col gap-8">
              {!videoEnded && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-white/30 font-sans text-sm tracking-widest uppercase text-center lg:text-left"
                >
                  Haz scroll para revelar los componentes
                </motion.p>
              )}

              {COMPONENTS.map((comp, i) => (
                <motion.div
                  key={comp.name}
                  initial={{ opacity: 0 }}
                  animate={videoEnded ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex items-start gap-4"
                >
                  {/* Callout line + dot pointing LEFT (toward video) */}
                  <div className="flex items-center flex-shrink-0 mt-[0.55rem]">
                    {/* Horizontal line sweeping in from left */}
                    <motion.div
                      className="h-[1px] bg-gradient-to-r from-transparent to-primary"
                      initial={{ width: 0 }}
                      animate={videoEnded ? { width: comp.lineWidth } : { width: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: i * 0.15 + 0.08,
                        ease: "easeOut",
                      }}
                      style={{ display: "block" }}
                    />
                    {/* Terminal dot */}
                    <motion.div
                      className="w-2 h-2 rounded-full bg-primary flex-shrink-0 ml-0"
                      initial={{ scale: 0 }}
                      animate={videoEnded ? { scale: [0, 1.5, 1] } : { scale: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: i * 0.15 + 0.28,
                        ease: "easeOut",
                      }}
                    />
                  </div>

                  {/* Label */}
                  <div>
                    <h3 className="font-display text-lg md:text-xl text-white tracking-widest leading-tight">
                      {comp.name}
                    </h3>
                    <p className="text-white/45 font-sans text-sm leading-relaxed mt-1 max-w-xs">
                      {comp.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
