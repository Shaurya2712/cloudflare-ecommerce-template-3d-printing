import { getDb } from "@/lib/db";
import { inquiries } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { InquiryList } from "@/components/admin/InquiryList";
import { requireAdminSession } from "@/lib/auth";

export const runtime = "edge";

export default async function AdminInquiriesPage() {
  await requireAdminSession();
  const db = getDb();

  const allInquiries = await db
    .select()
    .from(inquiries)
    .orderBy(desc(inquiries.createdAt));

  return (
    <div className="space-y-8">
      <header className="rounded-[2rem] border border-black/10 bg-white/80 p-8 shadow-[0_40px_120px_-60px_rgba(15,15,15,0.18)] backdrop-blur-3xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Inquiry management</p>
            <h1 className="mt-3 text-3xl font-semibold text-gray-950">Custom printing requests</h1>
          </div>
          <p className="max-w-xl text-sm leading-7 text-gray-600">
            Review recent requests, surface attachments, and respond faster from one polished admin view.
          </p>
        </div>
      </header>

      <InquiryList inquiries={allInquiries} />
    </div>
  );
}
