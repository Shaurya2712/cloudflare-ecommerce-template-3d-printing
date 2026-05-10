import { getDb } from "@/lib/db";
import { products, categories } from "@/lib/db/schema";
import { eq, like, or, desc, sql } from "drizzle-orm";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();

  if (!q || q.length < 2) {
    return Response.json({ suggestions: [], categories: [] });
  }

  const db = getDb();

  // Get product suggestions
  const productSuggestions = await db
    .select({
      id: products.id,
      name: products.name,
      categoryName: categories.name,
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(
      or(
        like(products.name, `%${q}%`),
        like(products.description, `%${q}%`)
      )
    )
    .orderBy(desc(products.createdAt))
    .limit(5);

  // Get category suggestions
  const categorySuggestions = await db
    .select({
      id: categories.id,
      name: categories.name,
      slug: categories.slug,
    })
    .from(categories)
    .where(like(categories.name, `%${q}%`))
    .orderBy(desc(categories.createdAt))
    .limit(3);

  return Response.json({
    suggestions: productSuggestions.map(p => ({
      type: "product",
      id: p.id,
      text: p.name,
      category: p.categoryName,
    })),
    categories: categorySuggestions.map(c => ({
      type: "category",
      id: c.id,
      text: c.name,
      slug: c.slug,
    })),
  });
}