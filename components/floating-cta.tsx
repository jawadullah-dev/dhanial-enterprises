import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

export function FloatingCta() {
  return (
    <>
      {/* Mobile sticky bottom bar (< md) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCE5EE] bg-white/95 backdrop-blur-sm p-2.5 md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={SITE.phoneHref}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#DCE5EE] bg-[#0A2540] px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#061A2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0]"
          >
            <Phone className="h-4 w-4 text-[#18A0E0]" />
            <span>Call</span>
          </a>
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 text-sm font-semibold text-[#061A2E] transition-colors duration-150 hover:bg-[#1DAE54] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Desktop floating WhatsApp button (>= md) */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:block">
        <a
          href={SITE.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp ${SITE.representative}`}
          className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-[#061A2E] shadow-lg transition-all duration-150 hover:bg-[#1DAE54] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0] focus-visible:ring-offset-2"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span>WhatsApp {SITE.representative}</span>
        </a>
      </div>
    </>
  );
}
