"use client";

import { Suspense, startTransition, useState, useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

const SearchIcon = (
  <svg
    data-testid="geist-icon"
    height="16"
    strokeLinejoin="round"
    viewBox="0 0 16 16"
    width="16"
    style={{ color: "currentcolor" }}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1.5 6.5C1.5 3.73858 3.73858 1.5 6.5 1.5C9.26142 1.5 11.5 3.73858 11.5 6.5C11.5 9.26142 9.26142 11.5 6.5 11.5C3.73858 11.5 1.5 9.26142 1.5 6.5ZM6.5 0C2.91015 0 0 2.91015 0 6.5C0 10.0899 2.91015 13 6.5 13C8.02469 13 9.42677 12.475 10.5353 11.596L13.9697 15.0303L14.5 15.5607L15.5607 14.5L15.0303 13.9697L11.596 10.5353C12.475 9.42677 13 8.02469 13 6.5C13 2.91015 10.0899 0 6.5 0Z"
      fill="currentColor"
    ></path>
  </svg>
);

interface Suggestion {
  type: "product" | "category";
  id: string;
  text: string;
  category?: string;
  slug?: string;
}

function SearchInputContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.length < 2) {
        setSuggestions([]);
        setShowSuggestions(false);
        return;
      }

      try {
        const response = await fetch(`/api/search/suggestions?q=${encodeURIComponent(query)}`);
        const data: { suggestions: any[], categories: any[] } = await response.json();
        setSuggestions([...data.suggestions, ...data.categories]);
        setShowSuggestions(true);
        setSelectedIndex(-1);
      } catch (error) {
        console.error("Failed to fetch suggestions:", error);
        setSuggestions([]);
        setShowSuggestions(false);
      }
    };

    const debounceTimer = setTimeout(fetchSuggestions, 150);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target as Node) &&
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleChange(term: string) {
    setQuery(term);
  }

  function buildCategoryParams() {
    const categories = searchParams.getAll("category");
    const categoryValues = categories
      .flatMap((value) => value.split(","))
      .map((category) => category.trim())
      .filter(Boolean);

    return categoryValues
      .map((category) => `&category=${encodeURIComponent(category)}`)
      .join("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(
        `/search?q=${encodeURIComponent(query.trim())}${buildCategoryParams()}`
      );
      setShowSuggestions(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % suggestions.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex(prev => prev <= 0 ? suggestions.length - 1 : prev - 1);
        break;
      case "Enter":
        e.preventDefault();
        if (selectedIndex >= 0) {
          const suggestion = suggestions[selectedIndex];
          if (suggestion.type === "category") {
            router.push(`/products/${suggestion.slug}`);
          } else {
            router.push(`/products/${suggestion.category?.toLowerCase().replace(/\s+/g, "-")}/${suggestion.id}`);
          }
          setShowSuggestions(false);
        } else {
          handleSubmit(e);
        }
        break;
      case "Escape":
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;
    }
  }

  function handleSuggestionClick(suggestion: Suggestion) {
    if (suggestion.type === "category") {
      router.push(`/products/${suggestion.slug}`);
    } else {
      router.push(`/products/${suggestion.category?.toLowerCase().replace(/\s+/g, "-")}/${suggestion.id}`);
    }
    setShowSuggestions(false);
  }

  return (
    <div className="relative w-full">
      <form onSubmit={handleSubmit} className="flex w-full min-w-0 overflow-hidden rounded-full border border-gray-200 bg-gray-50 focus-within:border-gray-900 focus-within:ring-0 transition-colors">
        <span className="h-[40px] w-[40px] px-3 flex items-center justify-center text-gray-400">
          {SearchIcon}
        </span>
        <input
          ref={inputRef}
          name="q"
          autoComplete="off"
          enterKeyHint="search"
          spellCheck={false}
          placeholder={"Search Products…"}
          aria-label="Search"
          className="h-[40px] w-full min-w-0 bg-transparent px-3 text-sm text-gray-900 focus-visible:outline-none placeholder:text-gray-400"
          type="search"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.length >= 2 && setShowSuggestions(true)}
        />
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <div
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 z-50 mt-1 max-h-80 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg"
        >
          {suggestions.map((suggestion, index) => (
            <div
              key={`${suggestion.type}-${suggestion.id}`}
              className={`cursor-pointer px-4 py-3 hover:bg-gray-50 ${
                index === selectedIndex ? "bg-gray-50" : ""
              }`}
              onClick={() => handleSuggestionClick(suggestion)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-900">
                    {suggestion.text}
                  </div>
                  {suggestion.category && (
                    <div className="text-xs text-gray-500">
                      in {suggestion.category}
                    </div>
                  )}
                </div>
                <div className="ml-2 text-xs text-gray-400 capitalize">
                  {suggestion.type}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export const SearchInput = () => {
  return (
    <Suspense
      fallback={
        <div className="flex w-full min-w-0 overflow-hidden rounded-full border border-gray-200 bg-gray-50">
          <span className="h-[40px] w-[40px] px-3 flex items-center justify-center text-gray-400">
            {SearchIcon}
          </span>
          <input
            placeholder={"Search Products\u2026"}
            aria-label="Search"
            className="h-[40px] w-full min-w-0 bg-transparent px-3 text-sm"
            type="search"
            disabled
          />
        </div>
      }
    >
      <SearchInputContent />
    </Suspense>
  );
};
