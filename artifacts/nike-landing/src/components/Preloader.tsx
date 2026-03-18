import { motion } from "framer-motion";
import nikeLogoImg from "@assets/002-nike-logos-swoosh-white-removebg-preview_1773874260749.png";

export function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="relative flex flex-col items-center gap-8">
        {/* Nike logo image with scale + glow animation */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
          className="relative"
        >
          <motion.img
            src={nikeLogoImg}
            alt="Nike"
            className="w-48 h-auto object-contain mix-blend-screen"
            animate={{
              filter: [
                "drop-shadow(0 0 0px rgba(200,0,0,0))",
                "drop-shadow(0 0 30px rgba(200,0,0,0.8))",
                "drop-shadow(0 0 10px rgba(200,0,0,0.3))",
              ],
            }}
            transition={{ duration: 1.5, ease: "easeOut", times: [0, 0.5, 1] }}
          />
        </motion.div>

        {/* Progress bar */}
        <motion.div
          className="h-[2px] w-40 bg-white/10 overflow-hidden rounded-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Just Do It text */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="font-display text-white/40 text-sm tracking-[0.4em] uppercase"
        >
          Just Do It
        </motion.p>
      </div>
    </motion.div>
  );
}
