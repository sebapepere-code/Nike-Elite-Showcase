import { motion } from "framer-motion";

export function Philosophy() {
  const quote = "THE ONLY BAD WORKOUT IS THE ONE THAT DIDN'T HAPPEN.";
  const words = quote.split(" ");

  return (
    <section id="philosophy" className="w-full min-h-screen bg-black flex items-center justify-center py-32 relative overflow-hidden">
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="w-1 h-24 bg-gradient-to-b from-primary to-transparent mb-12"
        />

        <h2 className="font-display text-[12vw] md:text-[8vw] lg:text-[6vw] leading-[0.85] text-white max-w-6xl mx-auto flex flex-wrap justify-center gap-x-4 md:gap-x-8">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              className={i === 4 || i === 5 ? "text-primary italic" : ""}
            >
              {word}
            </motion.span>
          ))}
        </h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 text-white/60 font-sans text-lg md:text-2xl max-w-2xl font-light leading-relaxed"
        >
          Discipline is the bridge between goals and accomplishment. Every step, every drop of sweat, pushes the boundaries of what you thought was possible. 
          <strong className="text-white block mt-4 font-semibold">Exceed your limits.</strong>
        </motion.p>
      </div>
    </section>
  );
}
