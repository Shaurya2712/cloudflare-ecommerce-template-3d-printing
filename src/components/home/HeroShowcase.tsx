"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { hero, navigation, routes } from "@/constants/strings";

export function HeroShowcase(props: {
  livePrintQueueTitle?: string;
  livePrintQueueTime?: string;
  livePrintQueueProgressPct?: number;
}) {
  const livePrintQueueTitle = props.livePrintQueueTitle ?? hero.livePrintQueue.defaultTitle;
  const livePrintQueueTime = props.livePrintQueueTime ?? hero.livePrintQueue.defaultTime;
  const livePrintQueueProgressPct = Math.max(
    0,
    Math.min(100, Number(props.livePrintQueueProgressPct ?? 58) || 0)
  );
  return (
    <section className="relative overflow-hidden px-6 sm:px-12 py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.16),_transparent_32%),radial-gradient(circle_at_10%_20%,_rgba(196,174,92,0.12),_transparent_22%),linear-gradient(120deg,_rgba(255,255,255,0.04),_rgba(255,255,255,0))] opacity-90" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/60 to-transparent blur-3xl" />
      <div className="mx-auto flex max-w-6xl flex-col gap-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative z-10 max-w-2xl space-y-8">
          {/* <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-gray-700 shadow-xl shadow-black/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 dark:text-gray-200">
            Precision manufacturing for modern product design.
          </div> */}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <h1 className="text-5xl font-black tracking-[-0.05em] text-gray-950 dark:text-white sm:text-6xl lg:text-7xl">
              {hero.title}
            </h1>
            <p className="max-w-xl text-lg leading-8 text-gray-600 dark:text-gray-300 sm:text-xl">
              {hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href={routes.customPrinting} className="inline-flex items-center justify-center rounded-full bg-black px-7 py-4 text-sm font-semibold text-white transition hover:bg-gray-900 shadow-lg shadow-black/10">
                {navigation.uploadModel}
              </Link>
              <Link href={routes.products} className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-7 py-4 text-sm font-semibold text-gray-900 transition hover:border-accent hover:text-accent shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 dark:text-gray-100">
                {navigation.browseParts}
              </Link>
            </div>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {hero.features.map((feature) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="rounded-3xl border border-white/15 bg-white/80 p-6 shadow-[0_28px_70px_-40px_rgba(15,15,15,0.35)] backdrop-blur-3xl dark:border-white/10 dark:bg-slate-950/60"
              >
                <p className="text-sm uppercase tracking-[0.28em] text-gray-500 dark:text-gray-400">{feature.title}</p>
                <p className="mt-4 text-3xl font-semibold text-gray-950 dark:text-white">{feature.value}</p>
                <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">{feature.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative flex-1">
          <div className="absolute -right-8 top-16 h-80 w-80 rounded-[2.5rem] bg-gradient-to-br from-accent/20 via-white/10 to-transparent blur-3xl" />
          <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-slate-950/80 p-6 shadow-[0_40px_120px_-50px_rgba(15,15,15,0.55)] backdrop-blur-3xl">
            <div className="grid gap-5 rounded-[2.5rem] bg-slate-950/95 p-6 shadow-inner shadow-black/10">
              {hero.cards.map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.4em] text-gray-400">{item.label}</p>
                  <p className="mt-3 text-sm leading-7 text-gray-200">{item.detail}</p>
                </div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.8, ease: "easeOut" }}
              className="mt-8 rounded-[2.5rem] border border-white/10 bg-black/70 p-6 text-white"
            >
              <div className="flex items-center justify-between gap-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-gray-400">{hero.livePrintQueue.label}</p>
                  <h3 className="mt-3 text-2xl font-semibold">{livePrintQueueTitle}</h3>
                </div>
                <div className="rounded-3xl bg-white/10 px-4 py-3 text-right text-sm text-gray-100">{livePrintQueueTime}</div>
              </div>
              <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-white/80"
                  style={{ width: `${livePrintQueueProgressPct}%` }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
