"use client";

import { motion } from "framer-motion";
import { ProductImage } from "./ProductImage";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ProductItemProps {
  product: {
    id: string;
    name: string;
    basePrice: number;
    discountPct?: number;
    categoryId?: string;
    categorySlug: string;
    image: string;
  };
}

export const ProductItem = ({ product }: ProductItemProps) => {
  const { name, id, image, basePrice, discountPct, categorySlug } = product;
  const discount = Number(discountPct || 0) || 0;
  const hasDiscount = discount > 0;
  const finalPrice = basePrice * (1 - discount / 100);
  const productLink = `/products/${categorySlug}/${id}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className={cn(
        "group relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/90 shadow-[0_28px_70px_-40px_rgba(15,15,15,0.35)] transition-all duration-300 hover:border-accent hover:shadow-[0_40px_120px_-45px_rgba(184,149,90,0.22)] dark:border-white/10 dark:bg-slate-950/80"
      )}
    >
      <Link href={productLink} className="relative block aspect-[4/5] overflow-hidden">
        <ProductImage
          image={image}
          name={name}
          width={280}
          height={425}
          sizes="(max-width: 640px) 100vw, (max-width: 1154px) 33vw, (max-width: 1536px) 25vw, 20vw"
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
        />

        {hasDiscount && (
          <span className="absolute right-4 top-4 rounded-full border border-black/10 bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.25em] text-gray-950 shadow-[0_18px_55px_-30px_rgba(0,0,0,0.35)] backdrop-blur-sm dark:border-white/10 dark:bg-white/85 dark:text-gray-950">
            {discount}% OFF
          </span>
        )}
      </Link>

      <div className="relative z-10 flex flex-col gap-3 p-6">
        <Link href={productLink}>
          <h2 className="text-base font-semibold tracking-tight text-gray-950 transition-colors group-hover:text-accent dark:text-white">
            {name}
          </h2>
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-lg font-bold text-gray-950 dark:text-white">Rs. {finalPrice.toLocaleString("en-IN")}</span>
          {hasDiscount && (
            <span className="text-sm text-gray-500 line-through dark:text-gray-400">Rs. {basePrice.toLocaleString("en-IN")}</span>
          )}
        </div>
        {/* <div className="rounded-2xl border border-white/15 bg-white/60 px-4 py-2 text-[13px] uppercase tracking-[0.3em] text-gray-500 shadow-sm backdrop-blur-xl dark:bg-slate-900/50 dark:text-gray-400">
          Quick preview
        </div> */}
      </div>
    </motion.article>
  );
};
