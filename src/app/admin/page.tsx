import type { ReactNode } from "react";
import { getDb } from "@/lib/db";
import { products, orders, inquiries, categories, siteSettings } from "@/lib/db/schema";
import { eq, sql, desc } from "drizzle-orm";
import { FiBox, FiMessageSquare, FiShoppingCart, FiUsers } from "react-icons/fi";
import { admin } from "@/constants/strings";
import { requireAdminSession } from "@/lib/auth";
import { updateLivePrintQueueAction } from "@/app/actions";

export const runtime = "edge";

export default async function AdminDashboardPage() {
  await requireAdminSession();
  const db = getDb();

  const [settings] = await db.select().from(siteSettings).where(eq(siteSettings.id, "default")).limit(1);

  const [productCount] = await db.select({ count: sql<number>`count(*)` }).from(products);
  const [orderCount] = await db.select({ count: sql<number>`count(*)` }).from(orders);
  const [inquiryCount] = await db.select({ count: sql<number>`count(*)` }).from(inquiries);
  const [categoryCount] = await db.select({ count: sql<number>`count(*)` }).from(categories);

  const recentOrders = await db
    .select({
      id: orders.id,
      productName: products.name,
      finalPrice: orders.finalPrice,
      createdAt: orders.createdAt,
      status: orders.status,
    })
    .from(orders)
    .innerJoin(products, eq(orders.productId, products.id))
    .limit(5)
    .orderBy(desc(orders.createdAt));

  const recentInquiries = await db
    .select()
    .from(inquiries)
    .limit(5)
    .orderBy(desc(inquiries.createdAt));

  return (
    <div className="space-y-10">
      <div className="rounded-[2.5rem] border border-black/10 bg-white/80 p-8 shadow-[0_40px_120px_-60px_rgba(15,15,15,0.18)] backdrop-blur-3xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Dashboard Overview</p>
            <h1 className="mt-4 text-4xl font-semibold text-gray-950">Admin control center</h1>
          </div>
          <p className="max-w-xl text-sm leading-7 text-gray-600">
            Monitor orders, respond to inquiries, and manage product inventory with a clean operations interface.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard title={admin.stats.products} value={productCount.count} icon={<FiBox />} accent="text-accent" />
        <StatsCard title={admin.stats.orders} value={orderCount.count} icon={<FiShoppingCart />} accent="text-gray-950" />
        <StatsCard title={admin.stats.inquiries} value={inquiryCount.count} icon={<FiMessageSquare />} accent="text-accent" />
        <StatsCard title={admin.stats.categories} value={categoryCount.count} icon={<FiUsers />} accent="text-gray-950" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section className="rounded-[2rem] border border-black/10 bg-white/80 p-6 shadow-[0_40px_120px_-60px_rgba(15,15,15,0.18)] backdrop-blur-3xl">
          <div className="flex items-center justify-between gap-4 pb-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-950">Recent WhatsApp orders</h2>
              <p className="text-sm text-gray-500">Latest transactions from your customer chat flow.</p>
            </div>
            <span className="rounded-full bg-accent/20 px-4 py-2 text-sm font-semibold text-accent">Live</span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-4 text-left text-sm text-gray-800">
              <thead className="text-xs uppercase tracking-[0.28em] text-gray-500">
                <tr>
                  <th className="pb-3">Product</th>
                  <th className="pb-3">Total</th>
                  <th className="pb-3">Date</th>
                </tr>
              </thead>
              <tbody className="space-y-4">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="rounded-[1.5rem] bg-white">
                    <td className="py-4 pr-6 font-medium text-gray-950">{order.productName}</td>
                    <td className="py-4 pr-6 text-gray-700">₹{order.finalPrice.toLocaleString("en-IN")}</td>
                    <td className="py-4 text-gray-500">{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-[2rem] border border-black/10 bg-white/80 p-6 shadow-[0_40px_120px_-60px_rgba(15,15,15,0.18)] backdrop-blur-3xl">
          <div className="flex items-center justify-between gap-4 pb-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-950">Inquiry pulse</h2>
              <p className="text-sm text-gray-500">Customer requests waiting for your response.</p>
            </div>
            <span className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-gray-800">{inquiryCount.count} total</span>
          </div>
          <div className="space-y-4">
            {recentInquiries.map((inquiry) => (
              <div key={inquiry.id} className="rounded-3xl border border-black/10 bg-white p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-gray-950">{inquiry.name}</p>
                    <p className="text-sm text-gray-500">{inquiry.email}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase ${
                    inquiry.status === "pending" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"
                  }`}>
                    {inquiry.status}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-gray-700 italic">{inquiry.notes || "No message available."}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-[2rem] border border-black/10 bg-white/80 p-6 shadow-[0_40px_120px_-60px_rgba(15,15,15,0.18)] backdrop-blur-3xl">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Homepage widget</p>
            <h2 className="mt-2 text-xl font-semibold text-gray-950">Live print queue</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-gray-600">
            Updates the “Live Print Queue” card shown on the homepage hero.
          </p>
        </div>

        <form
          action={async (formData) => {
            "use server";
            const title = (formData.get("title") ?? "").toString();
            const time = (formData.get("time") ?? "").toString();
            const progressPct = Number.parseInt((formData.get("progressPct") ?? "0").toString(), 10);
            await updateLivePrintQueueAction({ title, time, progressPct });
          }}
          className="mt-6 grid gap-4 md:grid-cols-3"
        >
          <label className="flex flex-col gap-2 text-sm font-semibold text-gray-700">
            Title
            <input
              name="title"
              defaultValue={settings?.livePrintQueueTitle ?? "Next batch processing"}
              className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-gray-950 outline-none focus:border-accent focus:ring-4 focus:ring-accent/10"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-gray-700">
            Time
            <input
              name="time"
              defaultValue={settings?.livePrintQueueTime ?? "18:30"}
              className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-gray-950 outline-none focus:border-accent focus:ring-4 focus:ring-accent/10"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-gray-700">
            Progress (%)
            <input
              name="progressPct"
              type="number"
              min={0}
              max={100}
              defaultValue={settings?.livePrintQueueProgressPct ?? 58}
              className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-gray-950 outline-none focus:border-accent focus:ring-4 focus:ring-accent/10"
            />
          </label>
          <div className="md:col-span-3">
            <button className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-900">
              Save widget
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function StatsCard({ title, value, icon, accent }: { title: string; value: number; icon: React.ReactNode; accent: string }) {
  return (
    <div className="rounded-[2rem] border border-black/10 bg-white/80 p-6 shadow-[0_30px_80px_-55px_rgba(15,15,15,0.18)] backdrop-blur-3xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">{title}</p>
          <h3 className="mt-3 text-3xl font-semibold text-gray-950">{value}</h3>
        </div>
        <div className={"inline-flex h-14 w-14 items-center justify-center rounded-3xl border border-black/10 bg-white text-gray-950 text-xl shadow-lg shadow-black/10 " + accent}>
          {icon}
        </div>
      </div>
    </div>
  );
}
