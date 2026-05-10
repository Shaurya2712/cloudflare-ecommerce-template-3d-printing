"use client";

import Link from "next/link";
import { FiX } from "react-icons/fi";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface SearchFiltersProps {
  categories: Category[];
  currentQuery: string;
  currentCategories: string[];
}

function buildSearchHref(query: string, categories: string[]) {
  const params = [];
  const trimmedQuery = query.trim();

  if (trimmedQuery) {
    params.push(`q=${encodeURIComponent(trimmedQuery)}`);
  }

  categories.forEach((slug) => {
    if (slug) {
      params.push(`category=${encodeURIComponent(slug)}`);
    }
  });

  return `/search${params.length ? `?${params.join("&")}` : ""}`;
}

export function SearchFilters({
  categories,
  currentQuery,
  currentCategories,
}: SearchFiltersProps) {
  return (
    <div className="mb-12 space-y-6">
      {/* Active Filters */}
      <div className="flex flex-wrap items-center gap-3">
        {currentQuery && (
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/80 px-5 py-2.5 dark:bg-slate-950/70">
            <span className="text-sm text-gray-900 dark:text-white">
              <span className="font-medium">Search:</span> &quot;{currentQuery}&quot;
            </span>
            <Link
              href={buildSearchHref("", currentCategories)}
              className="ml-1 text-gray-400 transition hover:text-gray-600 dark:hover:text-gray-300"
              title="Clear search"
            >
              <FiX size={16} />
            </Link>
          </div>
        )}

        {currentCategories.map((slug) => {
          const category = categories.find((c) => c.slug === slug);
          return (
            <div
              key={slug}
              className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/80 px-5 py-2.5 dark:bg-slate-950/70"
            >
              <span className="text-sm text-gray-900 dark:text-white">
                <span className="font-medium">Category:</span>{" "}
                {category?.name || slug}
              </span>
              <Link
                href={buildSearchHref(
                  currentQuery,
                  currentCategories.filter((item) => item !== slug)
                )}
                className="ml-1 text-gray-400 transition hover:text-gray-600 dark:hover:text-gray-300"
                title={`Remove ${category?.name || slug}`}
              >
                <FiX size={16} />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Category Filter Section */}
      <div className="rounded-[1.5rem] border border-white/15 bg-white/50 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/50">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gray-500 dark:text-gray-400">
            Refine by category
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {categories.map((cat) => {
            const active = currentCategories.includes(cat.slug);
            const nextCategories = active
              ? currentCategories.filter((item) => item !== cat.slug)
              : [...currentCategories, cat.slug];

            return (
              <Link
                key={cat.id}
                href={buildSearchHref(currentQuery, nextCategories)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "border border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                    : "border border-white/20 bg-white/70 text-gray-900 hover:border-accent hover:bg-accent/10 hover:text-accent dark:border-white/10 dark:bg-slate-900/50 dark:text-white dark:hover:border-accent dark:hover:bg-accent/10 dark:hover:text-accent"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}