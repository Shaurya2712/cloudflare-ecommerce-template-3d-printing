"use client";

import { motion } from "framer-motion";
import { GridProducts, ProductItem } from "@/components/products";

interface SearchResultsClientProps {
  results: any[];
  isEmpty: boolean;
}

export function SearchResultsClient({ results, isEmpty }: SearchResultsClientProps) {
  if (isEmpty) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-[2rem] border border-dashed border-white/15 bg-white/50 p-16 text-center shadow-[0_30px_80px_-40px_rgba(15,15,15,0.18)] dark:border-white/10 dark:bg-slate-950/50"
      >
        <div className="mx-auto space-y-3">
          <div className="text-5xl">🔍</div>
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
            No results found
          </h3>
          <p className="text-sm leading-6 text-gray-600 dark:text-gray-300 max-w-md mx-auto">
            Try a broader search term, check the spelling, or explore our categories to discover more products.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <GridProducts className="grid-cols-auto-fill-350 gap-6">
        {results.map((product: any) => (
          <ProductItem
            key={product.id}
            product={product}
          />
        ))}
      </GridProducts>
    </motion.div>
  );
}
