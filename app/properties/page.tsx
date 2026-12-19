import type { Metadata } from "next";
import { Suspense } from "react";
import { ACTIVE_LISTINGS } from "@/data/listings";
import { SITE } from "@/lib/site";
import { PropertiesBrowser } from "@/components/properties-browser";

export const metadata: Metadata = {
  title: "Properties in DHA Islamabad — Buy, Rent & Wanted",
  description:
    "Browse verified DHA Phase 2, Phase 5, Phase 6, Margalla Enclave, DHA Margalla Orchard, and Askari Heights plots, apartments, houses, and commercial investment listings.",
};

export default function PropertiesPage() {
  return (
    <>
      <section className="bg-blueprint py-12 sm:py-14 text-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#18A0E0]">
            Verified Inventory · {ACTIVE_LISTINGS.length} Active Listings
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            DHA Islamabad Property Directory
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-white/80 sm:text-base">
            Filter by purpose, property type, DHA phase or project, budget, and
            installment availability. Tap WhatsApp on any card for direct
            confirmation with {SITE.representative}.
          </p>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <Suspense
            fallback={
              <div className="rounded-xl border border-[#DCE5EE] bg-[#F3F7FB] p-8 text-center text-sm text-[#5A6B7D]">
                Loading property directory…
              </div>
            }
          >
            <PropertiesBrowser />
          </Suspense>
        </div>
      </section>
    </>
  );
}
