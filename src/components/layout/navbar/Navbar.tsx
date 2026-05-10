"use client";

import Link from "next/link";
import { LinksDesktop } from "./LinksDesktop";
import { SearchInput } from "./SearchInput";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from "@/components/ui/sheet";
import { FiMenu, FiSearch, FiX } from "react-icons/fi";
import { navigation, routes, brand } from "@/constants/strings";

export const Navbar = () => {
  const linksData = [
    { path: routes.home, name: navigation.home },
    { path: routes.products, name: navigation.collection },
    { path: routes.customPrinting, name: navigation.customPrinting },
  ];

  return (
    <header className="sticky inset-x-0 top-4 z-50 mx-auto flex w-full max-w-7xl px-6 sm:px-12">
      <div className="relative flex w-full items-center justify-between rounded-[2rem] border border-white/15 bg-white/80 px-4 py-3 shadow-[0_20px_80px_-40px_rgba(15,15,15,0.45)] backdrop-blur-3xl dark:border-white/10 dark:bg-slate-950/70">
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/70 text-gray-900 shadow-sm shadow-black/5 transition hover:bg-white/90 dark:border-white/10 dark:bg-slate-900/70 dark:text-white lg:hidden">
                <FiMenu size={20} />
              </button>
            </SheetTrigger>

            <SheetContent side="left" className="w-full sm:w-80 p-0">
              <div className="flex h-full flex-col bg-slate-950 text-white">
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                  <SheetTitle className="text-lg font-semibold">{navigation.menu}</SheetTitle>
                  <SheetClose asChild>
                    <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-white transition hover:bg-white/20">
                      <FiX size={20} />
                    </button>
                  </SheetClose>
                </div>
                <nav className="flex-1 overflow-y-auto px-4 py-6">
                  <ul className="flex flex-col gap-3">
                    {linksData.map((link) => (
                      <li key={link.path}>
                        <SheetClose asChild>
                          <Link
                            href={link.path}
                            className="block rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm font-medium text-white transition hover:border-accent hover:text-accent"
                          >
                            {link.name}
                          </Link>
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </SheetContent>
          </Sheet>

          <Link href="/" className="flex items-center gap-3 rounded-2xl px-3 py-2 transition hover:opacity-90">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gray-950 text-white shadow-lg shadow-black/20">
              {brand.logoText}
            </div>
            <div className="hidden flex-col leading-tight sm:flex">
              <span className="text-md font-semibold text-gray-900 dark:text-white">{brand.name}</span>
              <span className="text-[11px] uppercase tracking-[0.32em] text-gray-500 dark:text-gray-400">{brand.tagline}</span>
            </div>
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            <LinksDesktop />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end gap-3">
          <Link
            href="/search"
            aria-label={navigation.search}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/70 text-gray-900 shadow-sm shadow-black/5 transition hover:bg-white/90 dark:border-white/10 dark:bg-slate-900/70 dark:text-white lg:hidden"
          >
            <FiSearch size={18} />
          </Link>
          <div className="hidden w-[300px] lg:block">
            <SearchInput />
          </div>
          <Link
            href={routes.customPrinting}
            className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-900 shadow-lg shadow-black/20"
          >
            {navigation.startPrinting}
            {/* <FiArrowRight size={16} /> */}
          </Link>
          {/* <ThemeToggle /> */}
        </div>
      </div>
    </header>
  );
};
