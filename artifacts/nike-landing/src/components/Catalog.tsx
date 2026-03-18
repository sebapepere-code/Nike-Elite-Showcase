import { motion } from "framer-motion";
import { ShoppingBag, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Import actual product reference images from attached assets
import imgAirMaxPlus from "@assets/b22136a270ee439ec8f5cc7d3d1ecc85_1773858447624.jpg";
import imgReactInfinity from "@assets/95ac64b89b90b4f32150101dc044fb59_1773858447625.jpg";
import imgAirMaxRed from "@assets/e8975db57c7fca0596e560318c4a6f1e_1773858447624.jpg";

interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  colors: string[];
  gradient: string;
  image: string;
  badge?: string;
}

const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "AIR MAX PLUS",
    tagline: "Make the ground shake.",
    price: 249.99,
    colors: ["#FF4500", "#1a0a00", "#f5a623"],
    gradient: "from-orange-900/60 to-black",
    image: imgAirMaxPlus,
    badge: "New Drop",
  },
  {
    id: "2",
    name: "REACT INFINITY",
    tagline: "Keep running. Fearless.",
    price: 250.00,
    colors: ["#7c3aed", "#ec4899", "#ffffff"],
    gradient: "from-violet-900/60 to-black",
    image: imgReactInfinity,
    badge: "Best Seller",
  },
  {
    id: "3",
    name: "AIR MAX 2017",
    tagline: "Born for speed. Built to last.",
    price: 189.99,
    colors: ["#dc2626", "#111111", "#ffffff"],
    gradient: "from-red-900/60 to-black",
    image: imgAirMaxRed,
  },
  {
    id: "4",
    name: "PEGASUS TRAIL",
    tagline: "Find your wings off-road.",
    price: 199.99,
    colors: ["#16a34a", "#052e16", "#000000"],
    gradient: "from-emerald-900/60 to-black",
    image: imgAirMaxPlus, // reuse with different gradient tint
  },
];

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { toast } = useToast();

  const handleAdd = () => {
    toast({
      title: "Added to Bag",
      description: `${product.name} — $${product.price.toFixed(2)}`,
      duration: 3000,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group relative flex flex-col gap-5"
    >
      {/* Image Card */}
      <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-card border border-white/5 cursor-pointer">
        {/* Gradient overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-b ${product.gradient} opacity-50 group-hover:opacity-80 transition-opacity duration-500 z-10`}
        />

        {/* Actual product image */}
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 group-hover:-rotate-3 transition-all duration-700 ease-out"
          style={{
            filter:
              index === 3
                ? "hue-rotate(120deg) saturate(0.9)"
                : "none",
          }}
        />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 left-4 z-20 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-sm">
            {product.badge}
          </div>
        )}

        {/* Hover quick-add */}
        <motion.div
          className="absolute inset-x-4 bottom-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={false}
        >
          <button
            onClick={handleAdd}
            className="w-full flex items-center justify-center gap-2 bg-white text-black font-bold text-xs uppercase tracking-widest py-3 rounded-sm hover:bg-primary hover:text-white transition-colors duration-200"
          >
            <Plus size={14} />
            Quick Add
          </button>
        </motion.div>

        {/* Bag icon top-right */}
        <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-black/60 backdrop-blur-md p-2 rounded-full">
            <ShoppingBag size={18} className="text-white" />
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col gap-2 px-1">
        <div className="flex justify-between items-start">
          <h3 className="font-display text-2xl md:text-3xl tracking-wide leading-none">
            {product.name}
          </h3>
          <span className="font-sans font-bold text-base text-white">
            ${product.price.toFixed(2)}
          </span>
        </div>

        <p className="text-white/50 text-sm font-sans leading-snug">
          {product.tagline}
        </p>

        <div className="flex items-center justify-between mt-3">
          {/* Color swatches */}
          <div className="flex gap-2 items-center">
            {product.colors.map((color, i) => (
              <button
                key={i}
                className="w-4 h-4 rounded-full border border-white/20 hover:scale-125 transition-transform duration-200 hover:border-white/60"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>

          {/* Add to bag button */}
          <button
            onClick={handleAdd}
            className="text-[11px] font-bold uppercase tracking-widest border border-white/30 px-4 py-2 rounded hover:bg-white hover:text-black transition-colors duration-300"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function Catalog() {
  return (
    <section id="collections" className="w-full bg-background py-28 md:py-36">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-4">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-6xl md:text-8xl leading-none"
          >
            NEW
            <br />
            <span className="text-primary">ARRIVALS</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-2 md:text-right"
          >
            <p className="text-white/50 font-sans text-sm max-w-xs">
              Exclusive drops. Premium craftsmanship. Performance redefined.
            </p>
            <button className="hidden md:inline-block font-sans font-semibold text-sm uppercase tracking-widest border-b border-white hover:text-primary hover:border-primary transition-colors pb-1 self-end">
              View All Styles →
            </button>
          </motion.div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
          {PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* Mobile "View All" */}
        <div className="mt-14 flex justify-center md:hidden">
          <button className="font-sans font-semibold text-sm uppercase tracking-widest border border-white px-8 py-3 rounded-sm hover:bg-white hover:text-black transition-colors">
            View All Collections
          </button>
        </div>
      </div>
    </section>
  );
}
