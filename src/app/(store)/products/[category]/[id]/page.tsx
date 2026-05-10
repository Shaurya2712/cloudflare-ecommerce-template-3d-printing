import { getDb } from "@/lib/db";
import { products, productImages, productSizes, categories } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "./ProductDetailClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const runtime = "edge";

interface PageProps {
  params: Promise<{ id: string; category: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { id, category: categorySlug } = await params;
  const db = getDb();

  const [product] = await db
    .select({
      id: products.id,
      name: products.name,
      description: products.description,
      basePrice: products.basePrice,
      discountPct: products.discountPct,
      categoryName: categories.name,
      categorySlug: categories.slug,
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(eq(products.id, id))
    .limit(1);

  if (!product) {
    notFound();
  }

  const images = await db.select().from(productImages).where(eq(productImages.productId, id));
  const sizes = await db.select().from(productSizes).where(eq(productSizes.productId, id));

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
      <div className="mb-6">
        <Breadcrumbs
          items={[
            { label: "Products", href: "/products" },
            { label: product.categoryName, href: `/products/${product.categorySlug}` },
            { label: product.name },
          ]}
        />
      </div>
      <ProductDetailClient 
        product={product} 
        images={images} 
        sizes={sizes} 
      />
    </div>
  );
}
