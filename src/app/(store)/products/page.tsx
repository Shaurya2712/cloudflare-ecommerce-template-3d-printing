import { getDb } from "@/lib/db";
import { categories, products, productImages } from "@/lib/db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { CollectionClient } from "./CollectionClient";

export const runtime = "edge";

export default async function AllProductsPage() {
  const db = getDb();

  const allCategories = await db
    .select({ id: categories.id, name: categories.name, slug: categories.slug })
    .from(categories)
    .orderBy(desc(categories.createdAt));

  const allProducts = await db
    .select({
      id: products.id,
      name: products.name,
      basePrice: products.basePrice,
      discountPct: products.discountPct,
      categoryId: products.categoryId,
      categorySlug: categories.slug,
      image: sql<string>`min(${productImages.publicUrl})`,
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(productImages, eq(products.id, productImages.productId))
    .groupBy(products.id)
    .orderBy(desc(products.createdAt));

  return (
    <div className="px-6 sm:px-12 py-16 sm:py-20 max-w-7xl mx-auto w-full min-h-[70vh]">
      <div className="mb-12 space-y-4">
        <p className="text-sm uppercase tracking-[0.32em] text-gray-500 dark:text-gray-400">Complete product collection</p>
        <h1 className="text-4xl font-semibold tracking-tight text-gray-950 dark:text-white sm:text-5xl">Luxury 3D printed parts</h1>
        <p className="max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-300">
          Discover the full range of precision 3D prints, technical components, and designer objects curated for advanced applications.
        </p>
      </div>

      <CollectionClient categories={allCategories} products={allProducts as any} />
    </div>
  );
}
