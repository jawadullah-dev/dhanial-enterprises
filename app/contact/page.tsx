import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/contact-form";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

export const metadata: Metadata = {
  title: "Contact Dhanial Enterprises — Sector J, DHA Phase 2, Islamabad",
  description:
    "Contact Bilal Ahmad on 0330-5656560 (WhatsApp), landline 051-5418299, or visit Office No. 2, 1st Floor, Jahangir Plaza, Sector J, DHA Phase 2, Islamabad.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-blueprint py-12 sm:py-16 text-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#18A0E0]">
            Office &amp; Direct Desk
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Contact {SITE.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Speak directly with {SITE.representative} or visit our office in
            Sector J, DHA Phase 2, Islamabad.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F7FB] py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-[#DCE5EE] bg-white p-6 space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1E6FD9]">
                    Primary Contact
                  </p>
                  <h2 className="mt-1 font-serif text-xl font-semibold text-[#0B1B2B]">
                    {SITE.representative}
                  </h2>
                </div>

                <ul className="space-y-4 text-sm text-[#0B1B2B]">
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1E6FD9]" />
                    <div className="tabular-nums">
                      <p className="font-semibold">
                        Mobile / WhatsApp:{" "}
                        <a href={SITE.phoneHref} className="hover:underline">
                          {SITE.phoneDisplay}
                        </a>
                      </p>
                      <p className="text-[#5A6B7D]">
                        Landline:{" "}
                        <a href={SITE.landlineHref} className="hover:underline">
                          {SITE.landlineDisplay}
                        </a>
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1E6FD9]" />
                    <a
                      href={SITE.emailHref}
                      className="font-medium hover:underline break-all"
                    >
                      {SITE.email}
                    </a>
                  </li>

                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1E6FD9]" />
                    <span>{SITE.address}</span>
                  </li>

                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1E6FD9]" />
                    <div className="space-y-1">
                      {SITE.hours.map((h) => (
                        <p key={h.days}>
                          <span className="font-medium">{h.days}:</span>{" "}
                          <span className="text-[#5A6B7D]">{h.hours}</span>
                        </p>
                      ))}
                    </div>
                  </li>
                </ul>

                <div className="flex flex-col gap-2.5 pt-2">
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
                    <a
                      href={SITE.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Get directions</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                </div>

                <div className="flex items-center gap-3 border-t border-[#DCE5EE] pt-4 text-xs font-semibold">
                  <a
                    href={SITE.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1E6FD9] hover:underline"
                  >
                    Facebook
                  </a>
                  <span className="text-[#DCE5EE]">·</span>
                  <a
                    href={SITE.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1E6FD9] hover:underline"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <ContactForm />

              <div className="overflow-hidden rounded-xl border border-[#DCE5EE] bg-white">
                <iframe
                  title="Dhanial Enterprises Office Location — Sector J, DHA Phase 2, Islamabad"
                  src={SITE.mapsEmbedUrl}
                  className="h-[320px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
