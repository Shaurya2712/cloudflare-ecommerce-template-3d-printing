"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "@/app/actions";
import { toast } from "sonner";

export default function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const password = formData.get("password") as string;

    const result = await loginAction(password);
    if (result?.error) {
      toast.error(result.error);
      setLoading(false);
      return;
    }

    toast.success("Welcome back! Redirecting to admin...");
    router.push("/admin");
  }

  return (
    <div className="min-h-screen bg-background px-4 py-20 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_top,_rgba(212,176,106,0.12),transparent_28%),radial-gradient(circle_at_30%_10%,rgba(59,130,246,0.10),transparent_24%)]" />
      <div className="relative mx-auto w-full max-w-xl overflow-hidden rounded-[2.5rem] border border-black/10 bg-white/85 p-10 shadow-[0_40px_120px_-60px_rgba(15,15,15,0.22)] backdrop-blur-3xl">
        <div className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-gray-500">Admin Authentication</p>
          <h1 className="mt-4 text-4xl font-semibold text-gray-950">Ecommerce</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-600">
            Secure dashboard access for store administrators only.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="rounded-[2rem] border border-black/10 bg-white/70 p-6 shadow-[0_24px_70px_-45px_rgba(15,15,15,0.12)]">
            <label className="block text-sm font-semibold text-gray-700">Password</label>
            <input
              required
              name="password"
              type="password"
              placeholder="Enter your secure password"
              className="mt-4 w-full rounded-[1.75rem] border border-black/10 bg-white px-5 py-4 text-gray-950 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20"
            />
          </div>

          <button
            disabled={loading}
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-4 text-sm font-semibold text-black shadow-[0_18px_60px_-30px_rgba(212,176,106,0.65)] transition hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Verifying…" : "Unlock Admin"}
          </button>
        </form>
      </div>
    </div>
  );
}
