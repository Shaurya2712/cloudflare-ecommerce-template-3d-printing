import { getDb } from "@/lib/db";
import { products, categories, productImages } from "@/lib/db/schema";
import { eq, like, or, desc, sql, and } from "drizzle-orm";
import { GridProducts, ProductItem } from "@/components/products";
import { SearchInput } from "@/components/layout/navbar";
import { SearchFilters } from "@/components/search/SearchFilters";
import { SearchResultsClient } from "@/components/search/SearchResultsClient";

export const runtime = "edge";

export default async function SearchPage(props: {
  searchParams: Promise<{ q?: string | string[]; category?: string | string[] }>;
}) {
  const searchParams = await props.searchParams;
  const query = Array.isArray(searchParams.q)
    ? searchParams.q.join(" ").trim()
    : (searchParams.q || "").trim();

  const currentCategories = Array.from(
    new Set(
      (Array.isArray(searchParams.category)
        ? searchParams.category.flatMap((category) => category.split(","))
        : searchParams.category
        ? searchParams.category.split(",")
        : [])
        .map((category) => category.trim())
        .filter(Boolean)
    )
  );

  const db = getDb();

  // Get all categories for filter
  const allCategories = await db
    .select({ id: categories.id, name: categories.name, slug: categories.slug })
    .from(categories)
    .orderBy(desc(categories.createdAt));

  const baseQuery = db
    .select({
      id: products.id,
      name: products.name,
      basePrice: products.basePrice,
      discountPct: products.discountPct,
      categorySlug: categories.slug,
      categoryName: categories.name,
      image: sql<string>`min(${productImages.publicUrl})`,
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(productImages, eq(products.id, productImages.productId))
    .groupBy(products.id);

  let whereConditions = [];

  if (query) {
    whereConditions.push(
      or(
        like(products.name, `%${query}%`),
        like(products.description, `%${query}%`)
      )
    );
  }

  if (currentCategories.length > 0) {
    whereConditions.push(
      currentCategories.length === 1
        ? eq(categories.slug, currentCategories[0])
        : or(...currentCategories.map((slug) => eq(categories.slug, slug)))
    );
  }

  const results = query || currentCategories.length > 0
    ? await baseQuery
        .where(whereConditions.length > 1 ? and(...whereConditions) : whereConditions[0])
        .orderBy(desc(products.createdAt))
    : await baseQuery
        .where(eq(products.isFavorite, 1))
        .orderBy(sql`RANDOM()`)
        .limit(12);

  const finalResults =
    !query && currentCategories.length === 0 && results.length === 0
      ? await baseQuery.orderBy(sql`RANDOM()`).limit(12)
      : results;

  return (
    <div className="min-h-screen px-6 sm:px-12 pb-20 pt-28 sm:pt-32 md:py-20 md:pt-20 md:pb-24">
      <div className="pointer-events-none fixed inset-x-0 top-24 z-40 bg-gradient-to-b from-white/95 via-white/80 to-transparent pb-6 pt-6 backdrop-blur-2xl dark:from-slate-950/90 dark:via-slate-950/75 md:hidden">
        <div className="pointer-events-auto mx-auto w-full max-w-md px-4 sm:px-12">
          <SearchInput />
        </div>
      </div>

      {/* <div className="mx-auto mb-16 max-w-4xl space-y-4 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-gray-500 dark:text-gray-400">
          Instant product search
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-gray-950 dark:text-white sm:text-5xl">
          {query ? `Results for "${query}"` : "Search products"}
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-300">
          Find premium 3D printing parts and custom models instantly. Refine your search with product names or technical requirements.
        </p>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {query || currentCategories.length > 0
            ? `${finalResults.length} ${finalResults.length === 1 ? "result" : "results"} found`
            : finalResults.length === 0
            ? "No products available"
            : `${finalResults.length} products`}
        </p>
      </div> */}

      <div className="mx-auto max-w-6xl">

        {(query || currentCategories.length > 0) && (
          <SearchFilters
            categories={allCategories}
            currentQuery={query}
            currentCategories={currentCategories}
          />
        )}

        {finalResults.length > 0 ? (
          <SearchResultsClient results={finalResults} isEmpty={false} />
        ) : (
          <SearchResultsClient results={[]} isEmpty={true} />
        )}
      </div>
    </div>
  );
}
