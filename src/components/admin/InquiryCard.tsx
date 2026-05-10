"use client";

import { useState, useTransition } from "react";
import { FiDownload, FiMail, FiMessageSquare, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { updateInquiryStatusAction } from "@/app/actions";
import { getWhatsAppResponseUrl } from "@/lib/whatsapp";
import { toast } from "sonner";

export type AdminInquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  notes: string | null;
  fileR2Key: string | null;
  status: string;
  createdAt: Date | number | null;
};

function formatDate(value: Date | number | null) {
  if (!value) return "—";
  const date = value instanceof Date ? value : new Date(value * 1000);
  return date.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
}

export function InquiryCard({ inquiry }: { inquiry: AdminInquiry }) {
  const [expanded, setExpanded] = useState(false);
  const [isPending, startTransition] = useTransition();
  const status = inquiry.status;

  const nextStatus = status === "pending" ? "reviewed" : status === "reviewed" ? "closed" : "closed";
  const statusLabel = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <article className="rounded-[2rem] border border-black/10 bg-white/80 p-6 shadow-[0_28px_80px_-55px_rgba(15,15,15,0.22)] backdrop-blur-2xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
            <span className="rounded-full bg-accent/15 px-3 py-1 font-semibold uppercase tracking-[0.28em] text-accent">#{inquiry.id}</span>
            <span>{formatDate(inquiry.createdAt)}</span>
            <span className="rounded-full bg-black/5 px-3 py-1 text-xs font-semibold text-gray-700 uppercase tracking-[0.28em]">
              {inquiry.email}
            </span>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-950">{inquiry.name}</h2>
              <p className="mt-2 text-sm text-gray-600">{inquiry.phone}</p>
            </div>
            <div className="flex items-center gap-3">
              <form
                action={async () => {
                  try {
                    await updateInquiryStatusAction(inquiry.id, nextStatus);
                  } catch (error) {
                    toast.error("Failed to update inquiry status.");
                  }
                }}
              >
                <button
                  type="submit"
                  disabled={isPending}
                  onClick={() => {
                    startTransition(() => {});
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase transition ${
                    status === "pending"
                      ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                      : status === "reviewed"
                      ? "bg-blue-100 text-blue-800 hover:bg-blue-200"
                      : "bg-green-100 text-green-800 hover:bg-green-200"
                  }`}
                >
                  {isPending ? "Updating…" : statusLabel}
                </button>
              </form>
              <button
                type="button"
                onClick={() => setExpanded((value) => !value)}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm text-gray-900 transition hover:bg-white"
                aria-expanded={expanded}
              >
                {expanded ? "Hide details" : "View details"}
                {expanded ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="mt-6 grid gap-6 md:grid-cols-[1fr_320px]">
          <div className="rounded-[1.75rem] border border-black/10 bg-white/70 p-6 text-sm text-gray-700">
            <h3 className="text-base font-semibold text-gray-950">Message</h3>
            <p className="mt-3 leading-7 italic text-gray-700">
              {inquiry.notes || "No additional details provided."}
            </p>
          </div>

          <div className="space-y-4 rounded-[1.75rem] border border-black/10 bg-white/80 p-6">
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-gray-950">Actions</h3>
              <p className="text-sm text-gray-500">Reply quickly and keep the workflow moving.</p>
            </div>
            {inquiry.fileR2Key ? (
              <a
                href={`/api/storage/${inquiry.fileR2Key}`}
                download
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-gray-950 transition hover:bg-white/80"
              >
                <FiDownload />
                Download file
              </a>
            ) : (
              <div className="rounded-2xl border border-black/10 bg-white/70 px-4 py-3 text-sm text-gray-500">
                No file attachment available.
              </div>
            )}
            <div className="grid gap-3">
              <a
                href={getWhatsAppResponseUrl({ customerPhone: inquiry.phone, customerName: inquiry.name })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#22c35e]"
              >
                <FiMessageSquare />
                Reply on WhatsApp
              </a>
              <a
                href={`mailto:${inquiry.email}?subject=Regarding your inquiry #${inquiry.id}`}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-gray-950 transition hover:bg-white/80"
              >
                <FiMail />
                Send Email
              </a>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
