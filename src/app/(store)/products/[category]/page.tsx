import { getDb } from "@/lib/db";
import { categories, products, productImages } from "@/lib/db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { GridProducts, ProductItem } from "@/components/products";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const runtime = "edge";

interface Props {
  params: Promise<{
    category: string;
  }>;
}

export default async function CategoryPage({ params }: Props) {
  const { category: categorySlug } = await params;
  const db = getDb();

  const [category] = await db
    .select()
    .from(categories)
    .where(eq(categories.slug, categorySlug))
    .limit(1);

  if (!category) {
    notFound();
  }

  const categoryProducts = await db
    .select({
      id: products.id,
      name: products.name,
      basePrice: products.basePrice,
      discountPct: products.discountPct,
      categorySlug: categories.slug,
      image: sql<string>`min(${productImages.publicUrl})`,
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(productImages, eq(products.id, productImages.productId))
    .where(eq(categories.slug, categorySlug))
    .groupBy(products.id)
    .orderBy(desc(products.createdAt));

  return (
    <div className="px-6 sm:px-12 py-20 sm:py-24">
      <div className="mb-6">
        <Breadcrumbs
          items={[
            { label: "Products", href: "/products" },
            { label: category.name },
          ]}
        />
      </div>
      <div className="mb-10 space-y-3">
        <p className="text-sm uppercase tracking-[0.32em] text-gray-500 dark:text-gray-400">Category</p>
        <h1 className="text-4xl font-semibold text-gray-950 dark:text-white sm:text-5xl">{category.name}</h1>
        <p className="max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-300">
          Browse premium 3D printing products designed for performance, aesthetic detail, and advanced manufacturing.
        </p>
      </div>

      {categoryProducts.length > 0 ? (
        <GridProducts className="grid-cols-auto-fill-350 gap-6">
          {categoryProducts.map((product: any) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </GridProducts>
      ) : (
        <div className="rounded-[2rem] border border-dashed border-white/20 bg-white/80 p-14 text-center text-gray-500 shadow-[0_20px_60px_-40px_rgba(15,15,15,0.25)] dark:border-white/10 dark:bg-slate-950/70 dark:text-gray-400">
          No products found in this category.
        </div>
      )}
    </div>
  );
}
