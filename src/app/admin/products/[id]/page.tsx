import { getDb } from "@/lib/db";
import { products, categories, productSizes, productImages } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { requireAdminSession } from "@/lib/auth";

export const runtime = "edge";

export default async function AdminEditProductPage(props: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminSession();
  const { id } = await props.params;
  const db = getDb();

  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.id, id))
    .limit(1);

  if (!product) notFound();

  const allCategories = await db.select().from(categories);
  const existingSizes = await db.select().from(productSizes).where(eq(productSizes.productId, id));
  const existingImages = await db.select().from(productImages).where(eq(productImages.productId, id));

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Edit Product</h1>
        <p className="text-muted-foreground">Modify the details of your product.</p>
      </div>

      <ProductForm 
        product={product} 
        categories={allCategories} 
        existingSizes={existingSizes}
        existingImages={existingImages}
      />
    </div>
  );
}
