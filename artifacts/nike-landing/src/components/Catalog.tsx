import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useProducts, type Product } from "@/hooks/use-products";
import { useToast } from "@/hooks/use-toast";

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { toast } = useToast();

  const handleAdd = () => {
    toast({
      title: "Added to Bag",
      description: `${product.name} is ready for checkout.`,
      duration: 3000,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative flex flex-col gap-6"
    >
      {/* Image Area */}
      <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-card border border-white/5 cursor-pointer">
        <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-40 group-hover:opacity-100 transition-opacity duration-500`} />
        
        {/* Mock Sneaker Visual */}
        <div className="absolute inset-0 flex items-center justify-center p-8 transform group-hover:scale-110 group-hover:-rotate-6 transition-all duration-700 ease-out">
           <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl fill-white opacity-90">
             <path d="M85.4,61.9c-2.4-1.3-5-2.2-7.8-2.6c-4.4-0.6-8.5-0.1-12.4,1.4c-2.3,0.9-4.5,2.1-6.5,3.6c-1.3,0.9-2.5,2-3.6,3.1c-1.1-1-2.3-2-3.6-2.9c-3.1-2.5-6.6-4.5-10.4-5.8c-2.8-1-5.7-1.6-8.7-1.7c-5.8-0.2-11.4,1.1-16.5,3.8c-2.9,1.5-5.5,3.4-7.8,5.7c-1.5,1.5-2.9,3.1-4,4.9c-1,1.6-1.8,3.4-2.4,5.2c-0.5,1.7-0.8,3.5-0.9,5.3c0,0.8,0,1.6,0.1,2.3c0.2,2.8,1.2,5.4,2.8,7.6c1.6,2.2,3.9,3.9,6.5,4.9c2.4,0.9,5,1.3,7.6,1.2c5-0.3,9.7-2.1,13.7-5c2.9-2.1,5.4-4.8,7.3-7.9c1.4-2.3,2.5-4.8,3.2-7.5c0.6-2.3,1-4.7,1-7.1v-0.7c0.2-1.9,0.7-3.7,1.4-5.4c0.8-1.9,1.8-3.7,3-5.3c1.3-1.6,2.8-3.1,4.4-4.4c2.2-1.7,4.7-3.1,7.4-4c2.5-0.9,5.2-1.4,7.9-1.5c4-0.1,7.9,0.7,11.5,2.3c3,1.3,5.7,3.1,8,5.3c1.7,1.7,3.2,3.6,4.3,5.7c0.9,1.8,1.6,3.8,2,5.8c0.4,2,0.5,4.1,0.4,6.2c-0.2,3.3-1.1,6.5-2.6,9.4c-1.6,3.1-3.8,5.8-6.5,8c-3.1,2.5-6.7,4.3-10.6,5.3c-2.7,0.7-5.5,1-8.3,0.9l-23.7,21.5l1.6-11.2c8.8-1.5,16.8-5.8,22.8-12.3c4.7-5.1,7.9-11.5,9-18.4C88.6,71.2,87.6,66.2,85.4,61.9z" />
           </svg>
        </div>

        {/* Hover overlay content */}
        <div className="absolute top-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-black/50 backdrop-blur-md p-2 rounded-full">
            <ShoppingBag size={20} />
          </div>
        </div>
      </div>

      {/* Info Area */}
      <div className="flex flex-col gap-2 px-1">
        <div className="flex justify-between items-start">
          <h3 className="font-display text-3xl tracking-wide">{product.name}</h3>
          <span className="font-sans font-semibold text-lg">${product.price}</span>
        </div>
        
        <p className="text-white/50 text-sm font-sans">{product.tagline}</p>
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex gap-2">
            {product.colors.map((color, i) => (
              <div 
                key={i} 
                className="w-4 h-4 rounded-full border border-white/20"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          
          <button 
            onClick={handleAdd}
            className="text-xs font-bold uppercase tracking-widest border border-white/30 px-4 py-2 rounded hover:bg-white hover:text-black transition-colors duration-300"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function Catalog() {
  const { data: products, isLoading } = useProducts();

  return (
    <section id="collections" className="w-full bg-background py-32">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-display text-6xl md:text-8xl leading-none"
          >
            NEW <br/><span className="text-primary">ARRIVALS</span>
          </motion.h2>
          
          <motion.button 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="hidden md:block font-sans font-semibold text-sm uppercase tracking-widest border-b border-white hover:text-primary hover:border-primary transition-colors pb-1"
          >
            View All
          </motion.button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-[4/5] bg-card animate-pulse rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {products?.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
        
        <div className="mt-16 flex justify-center md:hidden">
          <button className="font-sans font-semibold text-sm uppercase tracking-widest border border-white px-8 py-3 rounded-sm hover:bg-white hover:text-black transition-colors">
            View All Collections
          </button>
        </div>
      </div>
    </section>
  );
}
