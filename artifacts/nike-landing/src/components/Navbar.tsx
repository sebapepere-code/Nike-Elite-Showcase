import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, ShoppingBag, Menu } from "lucide-react";
import { Link } from "wouter";
import nikeLogoImg from "@assets/002-nike-logos-swoosh-white-removebg-preview_1773874260749.png";

export function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(10, 10, 10, 0)", "rgba(10, 10, 10, 0.88)"]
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
          <img
            src={nikeLogoImg}
            alt="Nike"
            className="h-10 w-auto object-contain mix-blend-screen group-hover:opacity-80 transition-opacity duration-300"
          />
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
