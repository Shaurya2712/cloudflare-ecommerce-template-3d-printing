import { getDb } from "@/lib/db";
import { categories, products } from "@/lib/db/schema";
import { eq, sql } from "drizzle-orm";
import { FiPlus, FiGrid } from "react-icons/fi";
import { setCategoryFavoriteAction, upsertCategoryAction } from "@/app/actions";
import { requireAdminSession } from "@/lib/auth";
import { DeleteCategoryButton } from "@/components/admin/DeleteCategoryButton";
import { admin } from "@/constants/strings";

export const runtime = "edge";

export default async function AdminCategoriesPage() {
  await requireAdminSession();
  const db = getDb();

  const allCategories = await db
    .select({
      id: categories.id,
      name: categories.name,
      slug: categories.slug,
      isFavorite: categories.isFavorite,
      productCount: sql<number>`count(${products.id})`,
    })
    .from(categories)
    .leftJoin(products, eq(categories.id, products.categoryId))
    .groupBy(categories.id);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Categories</h1>
          <p className="text-muted-foreground">Manage your product classifications.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Category List */}
        <div className="lg:col-span-2 bg-card border rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-muted text-xs uppercase">
              <tr>
                <th className="px-6 py-4 font-medium text-muted-foreground">Category Name</th>
                <th className="px-6 py-4 font-medium text-muted-foreground">Slug</th>
                <th className="px-6 py-4 font-medium text-muted-foreground text-center">Products</th>
                <th className="px-6 py-4 font-medium text-muted-foreground text-right">Home</th>
                <th className="px-6 py-4 font-medium text-muted-foreground text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {allCategories.map((cat) => (
                <tr key={cat.id} className="hover:bg-muted/30 transition-colors text-sm">
                  <td className="px-6 py-4 font-bold">{cat.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">/{cat.slug}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs font-bold">
                      {cat.productCount}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <form action={setCategoryFavoriteAction.bind(null, cat.id, cat.isFavorite !== 1)}>
                      <button
                        className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] transition ${
                          cat.isFavorite === 1
                            ? "bg-black text-white hover:bg-black/90"
                            : "border border-black/10 bg-white hover:bg-gray-50"
                        }`}
                        title={cat.isFavorite === 1 ? "Remove from homepage favorites" : "Show on homepage"}
                      >
                        {cat.isFavorite === 1 ? admin.actions.featured : admin.actions.add}
                      </button>
                    </form>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <DeleteCategoryButton categoryId={cat.id} categoryName={cat.name} productCount={cat.productCount} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add Category Form */}
        <div className="bg-card border rounded-xl p-6 shadow-sm h-fit">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            Add New Category
          </h3>
          <form action={async (formData) => {
            "use server";
            const name = formData.get("name") as string;
            const slug = name.toLowerCase().replace(/\s+/g, "-");
            await upsertCategoryAction({ name, slug });
          }} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase text-muted-foreground">Name</label>
              <input
                required
                name="name"
                type="text"
                placeholder="e.g. Tabletop Miniatures"
                className="px-4 py-2 border rounded-md focus:ring-1 focus:ring-primary outline-none text-sm"
              />
            </div>
            <button className="w-full bg-primary text-primary-foreground py-2 rounded-md font-bold text-sm hover:opacity-90 transition-opacity mt-2">
              Create Category
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
