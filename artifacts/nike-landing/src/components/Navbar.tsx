import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, ShoppingBag, Menu } from "lucide-react";
import { Link } from "wouter";

export function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(10, 10, 10, 0)", "rgba(10, 10, 10, 0.85)"]
  );

  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ["blur(0px)", "blur(12px)"]
  );

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const swooshPath = "M11.64 35.85c-1.63-1.35-2.95-3.23-3.39-5.46-.62-3.08.35-5.91 2.5-8.06 1.7-1.7 4.12-2.69 6.62-2.69 1.61 0 3.32.36 4.74 1.07.54.27.99.63 1.34.99-.27-.18-.63-.36-.99-.45-1.97-.54-4.03-.36-5.82.54-1.7 8.06-3.05 2.24-3.68 4.03-.54 1.52-.45 3.14.27 4.57.63 1.35 1.7 2.42 3.05 3.05 1.88.81 4.03.9 6.09.45 3.05-.72 5.73-2.51 7.88-4.75 3.23-3.4 5.56-7.61 6.81-12.18.36-1.43.72-2.96.9-4.48.09-.81.18-1.61.18-2.42 0-.27 0-.63-.09-.9 0-.09 0-.18-.09-.27v-.09s0 .09.09.18c.36 1.08.63 2.15.81 3.31.45 2.78.27 5.64-.45 8.33-1.08 3.94-3.14 7.52-5.91 10.57-2.33 2.51-5.2 4.48-8.33 5.64-2.33.9-4.84 1.17-7.26.72-2.42-.36-4.66-1.34-6.54-2.87z";

  return (
    <motion.header
      style={{ backgroundColor, backdropFilter: backdropBlur }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent ${
        isScrolled ? "border-white/5 shadow-lg" : ""
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 group">
          <svg width="60" height="60" viewBox="0 0 45 45" className="fill-white group-hover:fill-primary transition-colors duration-300">
            <path d={swooshPath} />
          </svg>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: "Men", href: "#men" },
            { label: "Women", href: "#women" },
            { label: "Kids", href: "#kids" },
            { label: "Collections", href: "#kids" },
          ].map((item) => (
            <Link 
              key={item.label} 
              href={item.href}
              className="text-sm font-semibold tracking-widest uppercase text-white/80 hover:text-white relative group"
            >
              {item.label}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <button className="text-white/80 hover:text-white hover:scale-110 transition-all duration-200">
            <Search size={20} />
          </button>
          <button className="text-white/80 hover:text-white hover:scale-110 transition-all duration-200 relative group">
            <ShoppingBag size={20} />
            <span className="absolute -top-1 -right-1.5 w-4 h-4 bg-primary text-[9px] font-bold flex items-center justify-center rounded-full text-white scale-0 group-hover:scale-100 transition-transform">
              2
            </span>
          </button>
          <button className="md:hidden text-white/80 hover:text-white">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
