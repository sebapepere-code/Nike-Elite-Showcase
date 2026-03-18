import { motion } from "framer-motion";

export function Preloader() {
  // SVG path for a swoosh-like logo
  const swooshPath = "M11.64 35.85c-1.63-1.35-2.95-3.23-3.39-5.46-.62-3.08.35-5.91 2.5-8.06 1.7-1.7 4.12-2.69 6.62-2.69 1.61 0 3.32.36 4.74 1.07.54.27.99.63 1.34.99-.27-.18-.63-.36-.99-.45-1.97-.54-4.03-.36-5.82.54-1.7 8.06-3.05 2.24-3.68 4.03-.54 1.52-.45 3.14.27 4.57.63 1.35 1.7 2.42 3.05 3.05 1.88.81 4.03.9 6.09.45 3.05-.72 5.73-2.51 7.88-4.75 3.23-3.4 5.56-7.61 6.81-12.18.36-1.43.72-2.96.9-4.48.09-.81.18-1.61.18-2.42 0-.27 0-.63-.09-.9 0-.09 0-.18-.09-.27v-.09s0 .09.09.18c.36 1.08.63 2.15.81 3.31.45 2.78.27 5.64-.45 8.33-1.08 3.94-3.14 7.52-5.91 10.57-2.33 2.51-5.2 4.48-8.33 5.64-2.33.9-4.84 1.17-7.26.72-2.42-.36-4.66-1.34-6.54-2.87z";

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="relative flex flex-col items-center">
        <motion.svg
          width="120"
          height="120"
          viewBox="0 0 45 45"
          className="fill-none stroke-white"
          strokeWidth="1"
          initial="hidden"
          animate="visible"
        >
          <motion.path
            d={swooshPath}
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: {
                pathLength: 1,
                opacity: 1,
                transition: { duration: 1.5, ease: "easeInOut" }
              }
            }}
          />
          <motion.path
            d={swooshPath}
            className="fill-white stroke-none"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { delay: 1.2, duration: 0.5, ease: "easeOut" }
              }
            }}
          />
        </motion.svg>
        <motion.div
          className="mt-6 h-[2px] w-32 bg-white/10 overflow-hidden rounded-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="h-full bg-primary"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
