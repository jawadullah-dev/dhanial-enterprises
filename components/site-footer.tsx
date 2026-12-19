import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

export function SiteFooter() {
  return (
    <footer className="bg-[#061A2E] text-white border-t border-white/10 pb-20 md:pb-0">
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-1 ring-white/80 bg-white">
                <Image
                  src={SITE.logoPath}
                  alt={`${SITE.name} logo`}
                  width={64}
                  height={64}
                  sizes="64px"
                  className="h-full w-full object-cover scale-[1.03]"
                />
              </div>
              <div>
                <p className="font-serif text-lg font-semibold leading-tight">
                  {SITE.legalName}
                </p>
                <p className="text-xs text-white/70">{SITE.descriptor}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/75">
              {SITE.taglines.commitment}. {SITE.taglines.action}.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-white/85 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0]"
              >
                Facebook
              </a>
              <a
                href={SITE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-white/85 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0]"
              >
                Instagram
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#18A0E0]">
              Properties
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/properties?purpose=sale" className="hover:text-white">
                  Properties for Sale
                </Link>
              </li>
              <li>
                <Link href="/properties?purpose=rent" className="hover:text-white">
                  Apartments for Rent
                </Link>
              </li>
              <li>
                <Link href="/properties?purpose=wanted" className="hover:text-white">
                  Wanted / Client Requirements
                </Link>
              </li>
              <li>
                <Link href="/collections/commercial-investment" className="hover:text-white">
                  Commercial Investment
                </Link>
              </li>
              <li>
                <Link href="/collections/installment-plans" className="hover:text-white">
                  Installment Plans
                </Link>
              </li>
              <li>
                <Link href="/collections/askari-heights" className="hover:text-white">
                  Askari Heights Apartments
                </Link>
              </li>
              <li>
                <Link href="/collections/furnished-stays" className="hover:text-white">
                  Furnished Short-Stay
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#18A0E0]">
              Advisory & Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/services" className="hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/overseas" className="hover:text-white">
                  Overseas Pakistani Desk
                </Link>
              </li>
              <li>
                <Link href="/sell" className="hover:text-white">
                  List Your Property / Requirement
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Dhanial Enterprises
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact & Office Map
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#18A0E0]">
              Office & Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#18A0E0]" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#18A0E0]" />
                <span className="tabular-nums">
                  <a href={SITE.phoneHref} className="hover:text-white">
                    {SITE.phoneDisplay}
                  </a>{" "}
                  ·{" "}
                  <a href={SITE.landlineHref} className="hover:text-white">
                    {SITE.landlineDisplay}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp {SITE.representative}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#18A0E0]" />
                <a href={SITE.emailHref} className="hover:text-white break-all">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#18A0E0]" />
                <span className="text-xs leading-relaxed text-white/75">
                  Sun–Thu 9:00 AM–6:00 PM · Sat 9:00 AM–7:30 PM · Fri: Please call
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-white/65">
          <p>{SITE.disclaimer}</p>
          <p className="shrink-0">
            © 2026 {SITE.name}.
          </p>
        </div>
      </div>
    </footer>
  );
}
