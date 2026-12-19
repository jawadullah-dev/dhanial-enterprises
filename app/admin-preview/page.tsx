import type { Metadata } from "next";
import { AdminPreviewTable } from "@/components/admin-preview-table";

export const metadata: Metadata = {
  title: "Listings Manager Preview",
  robots: { index: false, follow: false },
};

export default function AdminPreviewPage() {
  return (
    <section className="bg-[#F3F7FB] py-12">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1E6FD9]">
            Owner Preview (Local Demo State)
          </p>
          <h1 className="mt-1 font-serif text-2xl font-semibold text-[#0B1B2B] sm:text-3xl">
            Listings Manager Preview
          </h1>
          <p className="mt-1 text-sm text-[#5A6B7D]">
            Preview of how listings can be added, edited, marked sold, or hidden
            without touching code. Changes here are in-memory only.
          </p>
        </div>
        <AdminPreviewTable />
      </div>
    </section>
  );
}
