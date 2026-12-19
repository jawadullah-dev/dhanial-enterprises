import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, MessageSquare, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

export const metadata: Metadata = {
  title: "Overseas Pakistani Desk — DHA Islamabad",
  description:
    "National and international clients are our core focus. Message on WhatsApp for verified DHA Islamabad plots, commercial installments, and Askari Heights apartments.",
};

const STEPS = [
  {
    step: "01",
    title: "Message your budget & preferred area",
    description:
      "Reach Bilal Ahmad on WhatsApp with your target DHA phase, Askari Heights tower, or commercial installment preference.",
    icon: MessageSquare,
  },
  {
    step: "02",
    title: "We share verified options",
    description:
      "Receive current, verified property options with clear demand, invoice, or installment breakdowns.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Next steps from shortlist to transfer",
    description:
      "Coordinate site visits, direct confirmation, and transfer guidance with one dedicated desk in Sector J, DHA Phase 2.",
    icon: CheckCircle2,
  },
];

export default function OverseasPage() {
  return (
    <>
      <section className="bg-blueprint py-12 sm:py-16 text-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-[#18A0E0]">
            <Globe2 className="h-3.5 w-3.5" />
            <span>Overseas Pakistani Desk</span>
          </div>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Property Guidance for Overseas Pakistanis
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            National and international clients are our core focus. Whether you
            are buying, selling, or investing in DHA Islamabad or Askari
            Heights, message on WhatsApp and we will share verified options and
            next steps.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button variant="whatsapp" size="lg" asChild>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp {SITE.representative} — {SITE.phoneDisplay}</span>
              </a>
            </Button>
            <Button variant="outline-light" size="lg" asChild>
              <Link href="/properties">
                <span>Browse current listings</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1E6FD9]">
            Simple Process
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#0B1B2B] sm:text-3xl">
            How We Work with Overseas Clients
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-xl border border-[#DCE5EE] bg-[#F3F7FB] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-xs font-bold tracking-widest text-[#1E6FD9] tabular-nums">
                      STEP {item.step}
                    </span>
                    <Icon className="h-5 w-5 text-[#1E6FD9]" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#0B1B2B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A6B7D]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
