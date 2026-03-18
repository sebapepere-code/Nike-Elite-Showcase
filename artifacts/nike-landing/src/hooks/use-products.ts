import { useQuery } from "@tanstack/react-query";
import { z } from "zod";

// Mock schema and data to satisfy the requirement for standard hooks
// In a real app, this would match your @shared/schema.ts and fetch from API

const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  tagline: z.string(),
  price: z.number(),
  colors: z.array(z.string()),
  gradient: z.string(),
});

export type Product = z.infer<typeof productSchema>;

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "AIR MAX PLUS",
    tagline: "Tuned Air. Ultimate Energy.",
    price: 249.99,
    colors: ["#FF4500", "#000000", "#FFFFFF"],
    gradient: "from-orange-600/20 to-neutral-900",
  },
  {
    id: "2",
    name: "REACT INFINITY",
    tagline: "Keep Running. Fearless.",
    price: 189.99,
    colors: ["#4F46E5", "#10B981", "#FFFFFF"],
    gradient: "from-indigo-600/20 to-neutral-900",
  },
  {
    id: "3",
    name: "AIR FORCE 1 RETRO",
    tagline: "The Legend Lives On.",
    price: 149.99,
    colors: ["#FFFFFF", "#E5E7EB", "#9CA3AF"],
    gradient: "from-neutral-400/20 to-neutral-900",
  },
  {
    id: "4",
    name: "PEGASUS TRAIL",
    tagline: "Find Your Wings Off-Road.",
    price: 199.99,
    colors: ["#10B981", "#047857", "#000000"],
    gradient: "from-emerald-600/20 to-neutral-900",
  }
];

export function useProducts() {
  return useQuery({
    queryKey: ["/api/products"],
    queryFn: async () => {
      // Simulate network delay for realistic feel
      await new Promise((resolve) => setTimeout(resolve, 800));
      return MOCK_PRODUCTS;
    },
  });
}
