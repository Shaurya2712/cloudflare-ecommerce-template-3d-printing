"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function AdminError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-20 text-center">
      <div className="rounded-[2rem] border border-black/10 bg-white/85 p-12 shadow-[0_40px_120px_-60px_rgba(15,15,15,0.22)] backdrop-blur-3xl">
        <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Admin error</p>
        <h1 className="mt-4 text-3xl font-semibold text-gray-950">Something went wrong.</h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600">
          We couldn’t load the admin interface. Refresh or return to the login page and try again.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black transition hover:bg-accent/90"
          >
            Retry
          </button>
          <Link
            href="/admin/login"
            className="rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-gray-950 transition hover:bg-white/80"
          >
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
}
