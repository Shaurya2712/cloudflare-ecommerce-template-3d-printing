"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiActivity,
  FiArrowLeft,
  FiBox,
  FiGrid,
  FiList,
  FiLogOut,
  FiMenu,
  FiMessageSquare,
  FiPieChart,
  FiSettings,
  FiX,
} from "react-icons/fi";

const adminLinks = [
  { href: "/admin", label: "Dashboard", icon: <FiPieChart /> },
  { href: "/admin/products", label: "Products", icon: <FiBox /> },
  { href: "/admin/categories", label: "Categories", icon: <FiGrid /> },
  { href: "/admin/inquiries", label: "Inquiries", icon: <FiMessageSquare /> },
//   { href: "/admin/orders", label: "Orders", icon: <FiList /> },
//   { href: "/admin/analytics", label: "Analytics", icon: <FiActivity /> },
//   { href: "/admin/settings", label: "Settings", icon: <FiSettings /> },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem("sh_admin_sidebar_collapsed") === "true";
  });

  useEffect(() => {
    window.localStorage.setItem("sh_admin_sidebar_collapsed", sidebarCollapsed ? "true" : "false");
  }, [sidebarCollapsed]);

  const activePath = useMemo(() => (pathname ? pathname.replace(/\/+$/, "") : "/admin"), [pathname]);

  const sidebarWidthClass = sidebarCollapsed ? "w-20" : "w-[280px]";
  const mainMarginClass = sidebarCollapsed ? "lg:ml-20" : "lg:ml-[280px]";

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-gray-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(circle_at_top,_rgba(212,176,106,0.12),transparent_28%),radial-gradient(circle_at_85%_10%,rgba(59,130,246,0.10),transparent_22%)]" />
      <div className="relative lg:flex">
        <div
          className={`fixed inset-y-0 left-0 z-50 transform border-r border-black/10 bg-white/80 shadow-[0_35px_100px_-55px_rgba(15,15,15,0.35)] backdrop-blur-2xl transition duration-300 ${sidebarWidthClass} ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <div className="flex h-full flex-col overflow-hidden">
            <div className="flex items-center justify-between gap-4 border-b border-black/10 px-5 py-6">
              <div className="flex items-center gap-3">
                {/* <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-accent/15 text-accent shadow-lg shadow-accent/10">
                  <FiPieChart size={20} />
                </div> */}
                {!sidebarCollapsed && (
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Ecommerce</p>
                    <h1 className="text-lg font-semibold text-gray-950">Admin Panel</h1>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-black/10 bg-white/70 text-gray-950 transition hover:bg-white lg:hidden"
                aria-label="Close navigation"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-6">
              {/* <div className="mb-6 p-4 rounded-[2rem] bg-white/5 border border-white/10 shadow-[0_30px_80px_-60px_rgba(255,255,255,0.15)]">
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Control center</p>
                <p className="mt-3 text-sm leading-6 text-gray-300">
                  Manage products, categories, inquiries and analytics with a secure admin experience.
                </p>
              </div> */}

              <nav className="space-y-3">
                {adminLinks.map((item) => {
                  const isActive =
                    item.href === activePath ||
                    (item.href !== "/admin" && activePath.startsWith(`${item.href}/`));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      title={item.label}
                      className={`group flex items-center gap-3 rounded-[2rem] px-4 py-4 text-sm font-semibold transition ${
                        isActive
                          ? "bg-white text-gray-950 shadow-[0_18px_55px_-35px_rgba(15,15,15,0.25)] ring-1 ring-accent/20"
                          : "text-gray-700 hover:bg-white/70 hover:text-gray-950"
                      }`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-3xl text-lg transition ${
                          isActive
                            ? "bg-[#d4b06a]/15 text-[#b8955a]"
                            : "bg-black/5 text-gray-800 group-hover:bg-[#d4b06a]/15 group-hover:text-[#b8955a]"
                        }`}
                      >
                        {item.icon}
                      </span>
                      {!sidebarCollapsed && <span>{item.label}</span>}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-black/10 px-4 py-5">
              <Link
                href="/api/auth/logout"
                prefetch={false}
                className="flex items-center justify-center gap-2 rounded-3xl border border-black/10 bg-white/70 px-4 py-3 text-sm font-semibold text-gray-950 transition hover:bg-white"
              >
                <FiLogOut />
                {!sidebarCollapsed && "Sign out"}
              </Link>
            </div>
          </div>
        </div>

        <div className={`${mainMarginClass} flex-1`}>
          <div className="sticky top-0 z-40 border-b border-black/10 bg-white/70 px-4 py-4 backdrop-blur-2xl lg:px-6">
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white/70 text-gray-950 transition hover:bg-white lg:hidden"
                aria-label="Open navigation"
              >
                <FiMenu size={20} />
              </button>
              <div className="flex-1">
                <p className="text-xs uppercase tracking-[0.35em] text-gray-500">Welcome back</p>
                <h2 className="text-lg font-semibold text-gray-950">Store administration</h2>
              </div>
              <button
                type="button"
                onClick={() => setSidebarCollapsed((value) => !value)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white/70 text-gray-950 transition hover:bg-white"
                aria-label="Toggle sidebar"
              >
                <FiArrowLeft size={18} />
              </button>
            </div>
          </div>

          <main className="min-h-screen px-4 py-6 sm:px-6 xl:px-8">{children}</main>
        </div>
      </div>

      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          aria-label="Close overlay"
        />
      )}
    </div>
  );
}
