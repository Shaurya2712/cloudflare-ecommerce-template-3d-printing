"use client";

import Link from "next/link";
import { FiPrinter } from "react-icons/fi";

export function CustomPrintingFAB() {
  return (
    <Link
      href="/custom-printing"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-slate-950/80 text-white shadow-lg backdrop-blur-xl transition hover:bg-white/10 hover:scale-105"
      aria-label="Custom Printing"
    >
      <FiPrinter size={24} />
    </Link>
  );
}