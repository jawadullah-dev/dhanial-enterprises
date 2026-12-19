import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

export default function NotFound() {
  return (
    <section className="bg-blueprint py-20 sm:py-28 text-white">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#18A0E0]">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          This listing or page is not available
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm text-white/75 sm:text-base">
          It may have been sold, updated, or moved. Browse our active DHA
          Islamabad listings or message {SITE.representative} directly on
          WhatsApp.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button variant="outline-light" size="lg" asChild>
            <Link href="/properties">
              <ArrowLeft className="h-4 w-4" />
              <span>Browse Active Listings</span>
            </Link>
          </Button>
          <Button variant="whatsapp" size="lg" asChild>
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>WhatsApp {SITE.phoneDisplay}</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
