import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { SellForm } from "@/components/sell-form";

export const metadata: Metadata = {
  title: "List Your Property or Post a Requirement",
  description:
    "Submit your DHA Islamabad plot, house, apartment, or commercial requirement directly to Dhanial Enterprises on WhatsApp.",
};

export default function SellPage() {
  return (
    <>
      <section className="bg-blueprint py-12 sm:py-16 text-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#18A0E0]">
            Owners &amp; Buyers Desk
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            List Your Property / Post a Requirement
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Share your plot, apartment, or commercial requirement. Submitting
            opens a prefilled WhatsApp message directly to {SITE.representative}{" "}
            ({SITE.phoneDisplay}).
          </p>
        </div>
      </section>

      <section className="bg-[#F3F7FB] py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SellForm />
        </div>
      </section>
    </>
  );
}
