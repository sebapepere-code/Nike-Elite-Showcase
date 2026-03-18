import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import videoSrc from "@assets/0318(1)_1773876559959.mp4";

const LINE_LEN = 36; // SVG line length in px

interface Annotation {
  name: string;
  func: string;
  ax: number;
  ay: number;
  dir: "left" | "right";
}

const ANNOTATIONS: Annotation[] = [
  {
    name: "Malla superior",
    func: "Transpirabilidad y ajuste flexible.",
    ax: 38,
    ay: 16,
    dir: "left",
  },
  {
    name: "Exoesqueleto (TPU)",
    func: "Estabilidad y soporte lateral.",
    ax: 76,
    ay: 27,
    dir: "right",
  },
  {
    name: "Plantilla",
    func: "Comodidad y absorción del sudor.",
    ax: 30,
    ay: 46,
    dir: "left",
  },
  {
    name: "Placa de transición",
    func: "Distribuye peso y evita torsiones.",
    ax: 54,
    ay: 64,
    dir: "right",
  },
  {
    name: "Columnas Shox",
    func: "Absorben impacto y devuelven energía.",
    ax: 72,
    ay: 79,
    dir: "left",
  },
  {
    name: "Suela exterior",
    func: "Tracción y resistencia al desgaste.",
    ax: 40,
    ay: 91,
    dir: "right",
  },
];

function CalloutLine({
  index,
  dir,
  visible,
}: {
  index: number;
  dir: "left" | "right";
  visible: boolean;
}) {
  const gradId = `callout-grad-${dir}-${index}`;
  return (
    <svg
      width={LINE_LEN}
      height={2}
      viewBox={`0 0 ${LINE_LEN} 2`}
      style={{ flexShrink: 0, overflow: "visible" }}
    >
      <defs>
        <linearGradient
          id={gradId}
          x1={dir === "right" ? "0%" : "100%"}
          y1="0%"
          x2={dir === "right" ? "100%" : "0%"}
          y2="0%"
        >
          <stop offset="0%" stopColor="hsl(0,90%,45%)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="white" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <motion.line
        x1="0"
        y1="1"
        x2={LINE_LEN}
        y2="1"
        stroke={`url(#${gradId})`}
        strokeWidth="1"
        strokeDasharray={LINE_LEN}
        initial={{ strokeDashoffset: LINE_LEN }}
        animate={visible ? { strokeDashoffset: 0 } : { strokeDashoffset: LINE_LEN }}
        transition={{
          duration: 0.3,
          delay: index * 0.13 + 0.14,
          ease: "easeOut",
        }}
      />
    </svg>
  );
}

export function VideoComponents() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const animFrameRef = useRef<number>(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const videoEnded = scrollProgress >= 0.95;

  // Scroll listener — only writes to ref, no re-renders
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const totalScrollable = sectionRef.current.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;
      const scrolled = -rect.top;
      targetProgressRef.current = Math.max(0, Math.min(1, scrolled / totalScrollable));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // RAF loop — lerp 0.12, scrub video silently, single state update per frame
  useEffect(() => {
    const tick = () => {
      const target = targetProgressRef.current;
      const curr = currentProgressRef.current;
      const next = curr + (target - curr) * 0.12;
      currentProgressRef.current = next;

      const video = videoRef.current;
      if (video && video.readyState >= 2 && video.duration) {
        video.currentTime = next * video.duration;
      }

      setScrollProgress(next);
      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, []);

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
            "linear-gradient(115deg, #0a0a0a 55%, rgba(90,0,0,0.22) 100%)",
        }}
      >
        {/* Tech grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,0,0,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,0,0,0.02) 1px,transparent 1px)",
            backgroundSize: "90px 90px",
          }}
        />
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 py-12">

          {/* Section title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center font-display text-2xl md:text-4xl lg:text-5xl text-white tracking-widest mb-8"
          >
            Componentes del último modelo
          </motion.h2>

          {/* Video container with overflow:visible for labels outside bounds */}
          <div
            className="relative mx-auto"
            style={{ width: "min(58vw, 520px)", overflow: "visible" }}
          >
            {/* The video */}
            <div
              className="relative rounded-xl overflow-hidden border border-red-900/20"
              style={{
                boxShadow:
                  "0 0 60px rgba(140,0,0,0.22), 0 0 120px rgba(140,0,0,0.08)",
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
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ boxShadow: "inset 0 0 40px rgba(140,0,0,0.10)" }}
              />
            </div>

            {/* ── Callout annotations overlaid on the video ── */}
            {ANNOTATIONS.map((ann, i) => (
              <motion.div
                key={ann.name}
                style={{
                  position: "absolute",
                  left: `${ann.ax}%`,
                  top: `${ann.ay}%`,
                  transform: "translateY(-50%)",
                  zIndex: 20,
                  pointerEvents: "none",
                }}
                initial={{ opacity: 0 }}
                animate={videoEnded ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.45, delay: i * 0.13 }}
              >
                {ann.dir === "right" ? (
                  <div className="flex items-center">
                    {/* Anchor dot */}
                    <motion.div
                      className="w-[7px] h-[7px] rounded-full bg-primary flex-shrink-0 ring-1 ring-primary/40"
                      initial={{ scale: 0 }}
                      animate={videoEnded ? { scale: [0, 1.8, 1] } : { scale: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.13 + 0.08 }}
                    />
                    {/* SVG callout line */}
                    <CalloutLine index={i} dir="right" visible={videoEnded} />
                    {/* Label badge */}
                    <div className="bg-black/80 backdrop-blur-md border border-white/10 px-2 py-[3px] rounded-sm flex-shrink-0">
                      <p className="font-display text-white text-[10px] tracking-[0.12em] whitespace-nowrap leading-tight">
                        {ann.name}
                      </p>
                      <p className="font-sans text-white/50 text-[8px] whitespace-nowrap leading-tight mt-[1px]">
                        {ann.func}
                      </p>
                    </div>
                  </div>
                ) : (
                  /* dir="left" — group translated left so dot aligns with (ax%, ay%) */
                  <div
                    className="flex items-center"
                    style={{ transform: "translateX(-100%)" }}
                  >
                    {/* Label badge */}
                    <div className="bg-black/80 backdrop-blur-md border border-white/10 px-2 py-[3px] rounded-sm flex-shrink-0">
                      <p className="font-display text-white text-[10px] tracking-[0.12em] whitespace-nowrap leading-tight text-right">
                        {ann.name}
                      </p>
                      <p className="font-sans text-white/50 text-[8px] whitespace-nowrap leading-tight mt-[1px] text-right">
                        {ann.func}
                      </p>
                    </div>
                    {/* SVG callout line */}
                    <CalloutLine index={i} dir="left" visible={videoEnded} />
                    {/* Anchor dot */}
                    <motion.div
                      className="w-[7px] h-[7px] rounded-full bg-primary flex-shrink-0 ring-1 ring-primary/40"
                      initial={{ scale: 0 }}
                      animate={videoEnded ? { scale: [0, 1.8, 1] } : { scale: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.13 + 0.08 }}
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="mt-6 w-full" style={{ maxWidth: "min(58vw, 520px)" }}>
            <div className="flex justify-between text-[9px] uppercase tracking-widest text-white/25 mb-1 font-sans">
              <span>Progreso</span>
              <span>{Math.round(scrollProgress * 100)}%</span>
            </div>
            <div className="h-[1px] w-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-primary"
                style={{ width: `${scrollProgress * 100}%` }}
              />
            </div>
          </div>

          {/* Scroll hint */}
          {!videoEnded && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 text-white/25 font-sans text-[10px] uppercase tracking-[0.2em]"
            >
              Haz scroll para revelar los componentes
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
