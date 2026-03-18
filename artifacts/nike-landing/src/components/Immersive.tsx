import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
}

export function Immersive() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const lineY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const section = sectionRef.current;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };

      // Cap particle count for performance on lower-end devices
      if (particlesRef.current.length > 150) return;

      // Spawn particles on cursor movement
      for (let i = 0; i < 4; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2 + 0.5;
        particlesRef.current.push({
          x: mouseRef.current.x + (Math.random() - 0.5) * 20,
          y: mouseRef.current.y + (Math.random() - 0.5) * 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          life: 1,
          maxLife: Math.random() * 60 + 40,
          size: Math.random() * 3 + 1,
          hue: Math.random() > 0.5 ? 16 : 280, // Orange or Purple
        });
      }
    };

    section?.addEventListener("mousemove", handleMouseMove);

    // Animated swoosh line driven by scroll
    let scrollProgress = 0;
    const handleScroll = () => {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const viewportH = window.innerHeight;
      scrollProgress = Math.max(
        0,
        Math.min(1, (viewportH - rect.top) / (viewportH + rect.height))
      );
    };
    window.addEventListener("scroll", handleScroll);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;

      // Draw scroll-driven energy lines (swoosh-like arcs)
      const numLines = 8;
      for (let i = 0; i < numLines; i++) {
        const progress = (scrollProgress + i * 0.1) % 1;
        const y = h * 0.4 + Math.sin(i * 0.7) * h * 0.2;

        ctx.beginPath();
        ctx.strokeStyle = `hsla(${i % 2 === 0 ? 16 : 280}, 100%, 60%, ${0.06 - i * 0.005})`;
        ctx.lineWidth = 1;

        // Bezier curve mimicking a swoosh
        ctx.moveTo(-w * 0.1, y + i * 15);
        ctx.bezierCurveTo(
          w * 0.3 + scrollProgress * w * 0.2,
          y - h * 0.15 - i * 10,
          w * 0.6 - scrollProgress * w * 0.1,
          y + h * 0.1 + i * 8,
          w * 1.1,
          y - i * 12
        );
        ctx.stroke();
      }

      // Draw cursor-reactive particles
      particlesRef.current = particlesRef.current.filter((p) => p.life > 0);

      for (const p of particlesRef.current) {
        const alpha = p.life / p.maxLife;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${alpha * 0.9})`;
        ctx.fill();

        // Add glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * alpha * 3, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${alpha * 0.15})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03; // slight gravity
        p.life -= 1;
        p.size *= 0.995;
      }

      // Draw connecting lines between nearby particles
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const a = particlesRef.current[i];
          const b = particlesRef.current[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 80) {
            const alpha = ((80 - dist) / 80) * (a.life / a.maxLife) * 0.3;
            ctx.beginPath();
            ctx.strokeStyle = `hsla(16, 100%, 65%, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
      section?.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-black overflow-hidden flex flex-col cursor-crosshair"
    >
      {/* Interactive Canvas — cursor particles + scroll lines */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 1 }}
      />

      {/* Ambient radial glows */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div className="absolute top-1/4 -left-1/4 w-[50vw] h-[50vw] bg-primary/20 rounded-full blur-[100px] animate-blob" />
        <div
          className="absolute bottom-1/4 -right-1/4 w-[60vw] h-[60vw] bg-purple-600/15 rounded-full blur-[120px] animate-blob"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Center text content */}
      <div
        className="relative flex-1 flex flex-col items-center justify-center text-center px-6"
        style={{ zIndex: 2 }}
      >
        <motion.p
          style={{ opacity }}
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-primary font-semibold mb-6"
        >
          Move your cursor to feel the energy
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="font-display text-[12vw] md:text-[8vw] leading-[0.85] tracking-tighter select-none"
        >
          YOUR LIMITS ARE
          <br />
          <span className="text-transparent [--tw-text-stroke-color:white] [-webkit-text-stroke:1px_rgba(255,255,255,0.3)] hover:[-webkit-text-stroke:1px_white] hover:text-primary transition-colors duration-700">
            JUST THE
          </span>{" "}
          BEGINNING.
        </motion.h2>

        {/* Scroll-progress driven animated line */}
        <motion.div
          className="relative w-40 h-[2px] bg-white/10 my-12 overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.div
            style={{ left: lineY }}
            className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-transparent via-primary to-transparent"
          />
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="bg-primary text-white font-display text-2xl md:text-3xl px-12 py-6 uppercase tracking-wider shadow-[0_0_40px_rgba(255,69,0,0.4)] hover:bg-white hover:text-black hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] transition-all duration-300"
        >
          Shop The Collection
        </motion.button>
      </div>

      {/* Simple Footer */}
      <footer
        className="relative w-full py-8 border-t border-white/10"
        style={{ zIndex: 2 }}
      >
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <svg
              width="36"
              height="36"
              viewBox="0 0 45 45"
              className="fill-white"
            >
              <path d="M11.64 35.85c-1.63-1.35-2.95-3.23-3.39-5.46-.62-3.08.35-5.91 2.5-8.06 1.7-1.7 4.12-2.69 6.62-2.69 1.61 0 3.32.36 4.74 1.07.54.27.99.63 1.34.99-.27-.18-.63-.36-.99-.45-1.97-.54-4.03-.36-5.82.54-1.7 8.06-3.05 2.24-3.68 4.03-.54 1.52-.45 3.14.27 4.57.63 1.35 1.7 2.42 3.05 3.05 1.88.81 4.03.9 6.09.45 3.05-.72 5.73-2.51 7.88-4.75 3.23-3.4 5.56-7.61 6.81-12.18.36-1.43.72-2.96.9-4.48.09-.81.18-1.61.18-2.42 0-.27 0-.63-.09-.9 0-.09 0-.18-.09-.27v-.09s0 .09.09.18c.36 1.08.63 2.15.81 3.31.45 2.78.27 5.64-.45 8.33-1.08 3.94-3.14 7.52-5.91 10.57-2.33 2.51-5.2 4.48-8.33 5.64-2.33.9-4.84 1.17-7.26.72-2.42-.36-4.66-1.34-6.54-2.87z" />
            </svg>
            <span className="text-sm font-sans text-white/50">
              &copy; {new Date().getFullYear()} Nike, Inc. All Rights Reserved
            </span>
          </div>
          <div className="flex gap-6 text-sm font-sans text-white/50">
            <a href="#" className="hover:text-white transition-colors">
              Terms of Use
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Cookie Settings
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
