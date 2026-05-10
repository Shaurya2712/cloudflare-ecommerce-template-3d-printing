import { getDb } from "@/lib/db";
import { categories, products, productImages, siteSettings } from "@/lib/db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { GridProducts, ProductItem } from "@/components/products";
import { HeroShowcase } from "@/components/home/HeroShowcase";
import Link from "next/link";
import { sections, routes, navigation } from "@/constants/strings";

export const runtime = "edge";

// Home page data load and layout.
// This page fetches featured categories and products from Cloudflare D1,
// then renders the homepage hero, category cards, and product grid.

export default async function HomePage() {
  const db = getDb();

  const favoriteCategories = await db
    .select()
    .from(categories)
    .where(eq(categories.isFavorite, 1))
    .orderBy(sql`RANDOM()`)
    .limit(6);

  const allCategories = favoriteCategories.length
    ? favoriteCategories
    : await db.select().from(categories).orderBy(desc(categories.createdAt)).limit(6);

  const [settings] = await db.select().from(siteSettings).where(eq(siteSettings.id, "default")).limit(1);

  const favorites = await db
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
    .where(eq(products.isFavorite, 1))
    .groupBy(products.id)
    .orderBy(sql`RANDOM()`)
    .limit(8);

  const featuredProducts =
    favorites.length > 0
      ? favorites
      : await db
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
          .groupBy(products.id)
          .orderBy(desc(products.createdAt))
          .limit(8);

  return (
    <div className="relative overflow-hidden">
      <HeroShowcase
        livePrintQueueTitle={settings?.livePrintQueueTitle}
        livePrintQueueTime={settings?.livePrintQueueTime}
        livePrintQueueProgressPct={settings?.livePrintQueueProgressPct}
      />

      <section className="relative mx-auto max-w-7xl px-6 sm:px-12 py-16 sm:py-20">
        <div className="mb-12 flex flex-col gap-4">
          {/* <div className="inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/75 px-4 py-2 text-sm text-gray-600 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70 dark:text-gray-300">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            Explore curated 3D-printing categories optimized for advanced fabrication.
          </div> */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-gray-950 dark:text-white">{sections.materialsApplications.title}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 dark:text-gray-400">
                {sections.materialsApplications.subtitle}
              </p>
            </div>
            <Link href={routes.products} className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-5 py-3 text-sm font-semibold text-gray-900 transition hover:border-accent hover:text-accent hover:bg-white dark:border-white/10 dark:bg-slate-950/70 dark:text-white">
              {sections.materialsApplications.viewCollection}
            </Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {allCategories.map((category) => (
            <Link
              key={category.id}
              href={`/products/${category.slug}`}
              className="group relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/85 p-8 text-left transition shadow-[0_24px_70px_-40px_rgba(15,15,15,0.4)] hover:-translate-y-1 hover:border-accent hover:shadow-[0_28px_90px_-45px_rgba(184,149,90,0.25)] dark:border-white/10 dark:bg-slate-950/75"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent-soft via-transparent to-transparent opacity-80 blur-2xl" />
              <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.36em] text-gray-500 dark:text-gray-400">Category</p>
                  <h3 className="mt-4 text-2xl font-semibold text-gray-950 dark:text-white">{category.name}</h3>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Explore tailored 3D prints for your next high-end application.</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 sm:px-12 py-16 sm:py-20">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-gray-950 dark:text-white">{sections.featuredBuilds.title}</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
              {sections.featuredBuilds.subtitle}
            </p>
          </div>
          <Link href={routes.products} className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-5 py-3 text-sm font-semibold text-gray-900 transition hover:border-accent hover:text-accent hover:bg-white dark:border-white/10 dark:bg-slate-950/70 dark:text-white">
            {sections.featuredBuilds.shopAll}
          </Link>
        </div>

        <GridProducts className="grid-cols-auto-fill-350 gap-6">
          {featuredProducts.map((product: any) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </GridProducts>
      </section>
    </div>
  );
}
