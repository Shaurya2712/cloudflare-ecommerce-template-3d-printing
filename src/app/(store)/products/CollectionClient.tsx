"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FiX } from "react-icons/fi";
import { GridProducts, ProductItem } from "@/components/products";
import { cn } from "@/lib/utils";

type Category = { id: string; name: string; slug: string };

type Product = {
  id: string;
  name: string;
  basePrice: number;
  discountPct?: number;
  categorySlug: string;
  categoryId: string;
  image: string;
};

export function CollectionClient(props: {
  categories: Category[];
  products: Product[];
}) {
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);

  const filteredProducts = useMemo(() => {
    if (selectedCategoryIds.length === 0) return props.products;
    const selected = new Set(selectedCategoryIds);
    return props.products.filter((p) => selected.has(p.categoryId));
  }, [props.products, selectedCategoryIds]);

  function toggleCategory(id: string) {
    setSelectedCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function clearCategory(id: string) {
    setSelectedCategoryIds((prev) => prev.filter((x) => x !== id));
  }

  function clearAll() {
    setSelectedCategoryIds([]);
  }

  return (
    <>
      <div className="mb-10">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gray-500 dark:text-gray-400">
            Filter by category
          </p>
          <Link
            href="/search"
            className="text-xs font-semibold uppercase tracking-[0.35em] text-gray-500 hover:text-accent dark:text-gray-400"
          >
            Search
          </Link>
        </div>

        <div className="mt-4 flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={clearAll}
            className={cn(
              "shrink-0 rounded-full border px-5 py-3 text-sm font-semibold shadow-sm backdrop-blur-xl transition",
              selectedCategoryIds.length === 0
                ? "border-black bg-black text-white"
                : "border-black/10 bg-white/80 text-gray-900 hover:border-accent hover:text-accent dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
            )}
          >
            All
          </button>

          {props.categories.map((cat) => {
            const active = selectedCategoryIds.includes(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => toggleCategory(cat.id)}
                className={cn(
                  "shrink-0 rounded-full border px-5 py-3 text-sm font-semibold shadow-sm backdrop-blur-xl transition inline-flex items-center gap-2",
                  active
                    ? "border-black bg-black text-white"
                    : "border-black/10 bg-white/80 text-gray-900 hover:border-accent hover:text-accent dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
                )}
              >
                <span>{cat.name}</span>
                {active && (
                  <span
                    role="button"
                    aria-label={`Remove ${cat.name} filter`}
                    onClick={(e) => {
                      e.stopPropagation();
                      clearCategory(cat.id);
                    }}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                  >
                    <FiX size={14} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <GridProducts className="grid-cols-auto-fill-350 gap-6">
        {filteredProducts.map((product: any) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </GridProducts>
    </>
  );
}

