import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Award, ShieldCheck } from "lucide-react";
import { SHOW_AUTHORIZATION_CLAIMS, SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

export const metadata: Metadata = {
  title: "About Dhanial Enterprises — DHA Phase 2, Islamabad",
  description:
    "Based in Sector J, DHA Phase 2, Dhanial Enterprises helps buyers, sellers and investors make transparent, verified property decisions across DHA Islamabad.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-blueprint py-12 sm:py-16 text-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#18A0E0]">
            About Us
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {SITE.legalName} — {SITE.descriptor}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            {SITE.taglines.primary}. {SITE.taglines.commitment}.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full ring-2 ring-[#DCE5EE] bg-white">
                  <Image
                    src={SITE.logoPath}
                    alt={`${SITE.name} logo`}
                    width={96}
                    height={96}
                    sizes="96px"
                    className="h-full w-full object-cover scale-[1.03]"
                  />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#0B1B2B]">
                    {SITE.name}
                  </h2>
                  <p className="text-sm text-[#5A6B7D]">{SITE.descriptor}</p>
                </div>
              </div>

              <p className="text-base leading-relaxed text-[#0B1B2B]">
                Based in Sector J, DHA Phase 2, {SITE.name} helps buyers,
                sellers and investors make transparent, verified property
                decisions across DHA Islamabad, Margalla Enclave and DHA
                Margalla Orchard. From Askari Heights apartments to Expressway
                commercial plots on installment plans, our team guides you from
                shortlist to transfer — your trust, our commitment.
              </p>

              {SHOW_AUTHORIZATION_CLAIMS && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#DCE5EE] bg-[#F3F7FB] p-4 flex items-center gap-3">
                    <Award className="h-5 w-5 shrink-0 text-[#B8943F]" />
                    <span className="text-sm font-semibold text-[#0B1B2B]">
                      Authorised DHA Dealer
                    </span>
                  </div>
                  <div className="rounded-xl border border-[#DCE5EE] bg-[#F3F7FB] p-4 flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-[#1E6FD9]" />
                    <span className="text-sm font-semibold text-[#0B1B2B]">
                      13+ Years of Trust &amp; Experience
                    </span>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild>
                  <Link href="/properties">Browse Listings</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/contact">Office Location &amp; Hours</Link>
                </Button>
              </div>
            </div>

            {/* Contact person block: Bilal Ahmad with monogram avatar, no photo */}
            <aside className="lg:col-span-5">
              <div className="rounded-xl border border-[#DCE5EE] bg-[#F3F7FB] p-6 space-y-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#0A2540] font-serif text-xl font-semibold text-white ring-2 ring-[#B8943F]/40">
                    BA
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1E6FD9]">
                      Representative &amp; Contact Person
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#0B1B2B]">
                      {SITE.representative}
                    </h3>
                    <p className="text-xs text-[#5A6B7D]">{SITE.name}</p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-[#DCE5EE] pt-4 text-sm text-[#0B1B2B]">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1E6FD9]" />
                    <span>{SITE.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5 tabular-nums">
                    <Phone className="h-4 w-4 shrink-0 text-[#1E6FD9]" />
                    <span>
                      {SITE.phoneDisplay} · {SITE.landlineDisplay}
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#1E6FD9]" />
                    <span>{SITE.email}</span>
                  </p>
                </div>

                <Button variant="whatsapp" className="w-full" asChild>
                  <a
                    href={SITE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp {SITE.representative}</span>
                  </a>
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
