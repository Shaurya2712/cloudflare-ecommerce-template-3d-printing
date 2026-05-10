"use client";

import { useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { InquiryCard, AdminInquiry } from "@/components/admin/InquiryCard";

const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "reviewed", label: "Reviewed" },
  { value: "closed", label: "Closed" },
];

export function InquiryList({ inquiries }: { inquiries: AdminInquiry[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => {
    return inquiries.filter((inquiry) => {
      const matchesQuery = query
        ? [inquiry.name, inquiry.email, inquiry.phone]
            .join(" ")
            .toLowerCase()
            .includes(query.toLowerCase())
        : true;
      const matchesStatus = status === "all" || inquiry.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [inquiries, query, status]);

  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-[1fr_220px] items-center">
        <div className="relative rounded-3xl border border-black/10 bg-white/80 px-4 py-3 shadow-[0_24px_70px_-45px_rgba(15,15,15,0.18)] backdrop-blur-2xl">
          <FiSearch className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search inquiries by name, email or phone"
            className="w-full bg-transparent pl-12 pr-4 text-sm text-gray-950 outline-none placeholder:text-gray-400"
          />
        </div>

        <div className="">
          {/* <label className="block text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">Filter status</label> */}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className=" w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-gray-950 outline-none"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value} className="bg-white text-gray-950">
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-black/10 bg-white/70 p-14 text-center text-gray-600 shadow-[0_24px_70px_-45px_rgba(15,15,15,0.12)] backdrop-blur-2xl">
          No inquiries match the current search or filter.
        </div>
      ) : (
        <div className="grid gap-6">
          {filtered.map((inquiry) => (
            <InquiryCard key={inquiry.id} inquiry={inquiry} />
          ))}
        </div>
      )}
    </section>
  );
}
