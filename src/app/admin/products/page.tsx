import { getDb } from "@/lib/db";
import { products, categories, productImages } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import Link from "next/link";
import { FiPlus, FiEdit2 } from "react-icons/fi";
import { deleteProductAction } from "@/app/actions";
import { requireAdminSession } from "@/lib/auth";
import { DeleteConfirmButton } from "@/components/admin/DeleteConfirmButton";

export const runtime = "edge";

export default async function AdminProductsPage() {
  await requireAdminSession();
  const db = getDb();

  const allProducts = await db
    .select({
      id: products.id,
      name: products.name,
      basePrice: products.basePrice,
      categoryName: categories.name,
      createdAt: products.createdAt,
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .orderBy(desc(products.createdAt));

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-muted-foreground">Manage your store&apos;s product catalog and inventory.</p>
        </div>
        <Link
          href="/admin/products/new"
          className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <FiPlus />
          <span>Add Product</span>
        </Link>
      </div>

      <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-muted text-xs uppercase">
              <tr>
                <th className="px-6 py-4 font-medium text-muted-foreground">Product</th>
                <th className="px-6 py-4 font-medium text-muted-foreground">Category</th>
                <th className="px-6 py-4 font-medium text-muted-foreground">Price</th>
                <th className="px-6 py-4 font-medium text-muted-foreground">Date Added</th>
                <th className="px-6 py-4 font-medium text-muted-foreground text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {allProducts.map((product) => (
                <tr key={product.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-medium">{product.name}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-secondary text-secondary-foreground text-[10px] rounded-md font-bold uppercase">
                      {product.categoryName}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">₹{product.basePrice.toLocaleString("en-IN")}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {product.createdAt ? new Date(product.createdAt).toLocaleDateString() : "N/A"}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="p-2 hover:bg-muted rounded-md transition-colors text-blue-500"
                        title="Edit"
                      >
                        <FiEdit2 />
                      </Link>
                      <DeleteConfirmButton
                        action={deleteProductAction}
                        id={product.id}
                        itemName={`Product ${product.name}`}
                        title="Delete product"
                        description={`Delete ${product.name}? This action cannot be undone.`}
                        triggerTitle="Delete product"
                        triggerClassName="p-2 hover:bg-red-50 rounded-md transition-colors text-red-500"
                        confirmLabel="Delete product"
                        cancelLabel="Cancel"
                        successMessage={`Product "${product.name}" deleted successfully.`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
