import { getDb } from "@/lib/db";
import { categories } from "@/lib/db/schema";
import { ProductForm } from "@/components/admin/ProductForm";
import { requireAdminSession } from "@/lib/auth";

export const runtime = "edge";

export default async function AdminNewProductPage() {
  await requireAdminSession();
  const db = getDb();
  const allCategories = await db.select().from(categories);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Add New Product</h1>
        <p className="text-muted-foreground">Fill in the details below to add a product to your catalog.</p>
      </div>

      <ProductForm categories={allCategories} />
    </div>
  );
}
