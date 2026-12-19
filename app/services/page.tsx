import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Globe2,
  Home,
  KeyRound,
  LandPlot,
  TrendingUp,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

export const metadata: Metadata = {
  title: "Real Estate Services — DHA Islamabad",
  description:
    "Residential plots, commercial investment, houses & designer homes, Askari Heights apartments, furnished short-stay rentals, and Overseas Pakistani Desk in DHA Islamabad.",
};

const SERVICES_DETAIL = [
  {
    title: "Residential Plots",
    description:
      "Sale and purchase of 5 Marla, 10 Marla, and 1 Kanal residential plots across DHA Phase 2, DHA Phase 5, DHA Phase 6, and Margalla Enclave.",
    icon: LandPlot,
    href: "/properties?purpose=sale&type=plot",
    cta: "Browse residential plots",
  },
  {
    title: "Commercial Plots & Investment",
    description:
      "Investment consultancy on commercial plots and plazas across DHA Phase 2, DHA Phase 5, DHA Phase 6 Expressway, Raya Commercial, Margalla Enclave, and DHA Margalla Orchard (including 2-year and 3-year installment plans).",
    icon: TrendingUp,
    href: "/collections/commercial-investment",
    cta: "View commercial desk",
  },
  {
    title: "Houses & Designer Homes",
    description:
      "Modern 1 Kanal designer homes and multi-generation corner luxury residences in DHA Phase 2 and DHA Phase 5.",
    icon: Home,
    href: "/properties?purpose=sale&type=house",
    cta: "View houses",
  },
  {
    title: "Askari Heights Apartments",
    description:
      "3 and 4-bedroom apartments for sale and monthly rent in Askari Heights 4, Askari Heights 5 (River View City), and Askari 15 Tower 1.",
    icon: Building2,
    href: "/collections/askari-heights",
    cta: "Explore Askari Heights",
  },
  {
    title: "Furnished Daily-Rent Apartments",
    description:
      "Fully furnished 1, 2, and 3-bedroom apartments with lounge for daily, short-stay, and long-stay rental in Sector E, DHA Phase 2.",
    icon: KeyRound,
    href: "/collections/furnished-stays",
    cta: "View furnished stays",
  },
  {
    title: "Overseas Pakistani Desk",
    description:
      "Dedicated support for overseas Pakistanis buying, selling, or investing in DHA Islamabad and Askari Heights with verified options shared directly on WhatsApp.",
    icon: Globe2,
    href: "/overseas",
    cta: "Overseas Pakistani Desk",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-blueprint py-12 sm:py-16 text-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#18A0E0]">
            Property Advisory
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Services &amp; Investment Desk
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            From Askari Heights apartments to Expressway commercial plots on
            installment plans, our team guides you from shortlist to transfer —{" "}
            {SITE.taglines.commitment.toLowerCase()}.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DETAIL.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className="flex flex-col rounded-xl border border-[#DCE5EE] bg-white p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#DCE5EE] bg-[#F3F7FB] text-[#1E6FD9]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-4 font-serif text-xl font-semibold text-[#0B1B2B]">
                    {svc.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5A6B7D]">
                    {svc.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#DCE5EE]">
                    <Link
                      href={svc.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E6FD9] hover:underline"
                    >
                      <span>{svc.cta}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-xl border border-[#DCE5EE] bg-[#F3F7FB] p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#0B1B2B]">
                Looking to sell or post a requirement?
              </h2>
              <p className="mt-1 text-sm text-[#5A6B7D]">
                Share your plot, apartment, or buyer requirement directly with{" "}
                {SITE.representative}.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row shrink-0">
              <Button variant="whatsapp" asChild>
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp {SITE.phoneDisplay}</span>
                </a>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/sell">List your property</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
