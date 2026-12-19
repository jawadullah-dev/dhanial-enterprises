import Link from "next/link";
import {
  Maximize2,
  BedDouble,
  Bath,
  ArrowRight,
} from "lucide-react";
import type { Listing } from "@/data/listings";
import { PROPERTY_TYPE_LABELS } from "@/data/listings";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { PropertyTypeIcon } from "@/components/icons/property-type-icon";

export function ListingCard({ listing }: { listing: Listing }) {

  if (listing.purpose === "wanted") {
    return (
      <article className="flex flex-col overflow-hidden rounded-xl border border-[#DCE5EE] bg-white transition-all duration-150 hover:border-[#1E6FD9]/40 hover:shadow-md">
        <div className="bg-blueprint flex h-[88px] items-center justify-between gap-3 px-5 text-white">
          <div className="min-w-0">
            <span className="inline-block rounded border border-[#B8943F]/50 bg-[#B8943F]/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F6E2B3]">
              Client Requirement
            </span>
            <p className="mt-1 truncate text-xs font-semibold uppercase tracking-wider text-white/90">
              {listing.projectEyebrow}
            </p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
            <PropertyTypeIcon
              type={listing.propertyType}
              className="h-5 w-5 text-[#18A0E0]"
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {listing.flags.installment && (
              <Badge variant="blue">Installments</Badge>
            )}
            <Badge variant="gold">Required</Badge>
          </div>

          <h3 className="font-serif text-lg font-semibold leading-snug tracking-tight text-[#0B1B2B] line-clamp-2">
            <Link
              href={`/properties/${listing.slug}`}
              className="hover:text-[#1E6FD9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0] rounded"
            >
              {listing.title}
            </Link>
          </h3>

          <p className="mt-1 text-xs text-[#5A6B7D]">{listing.location}</p>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#0B1B2B] tabular-nums">
            {listing.sizeLabel && (
              <span className="inline-flex items-center gap-1.5">
                <Maximize2 className="h-3.5 w-3.5 text-[#1E6FD9]" />
                {listing.sizeLabel}
              </span>
            )}
            {listing.features.slice(0, 2).map((f) => (
              <span key={f} className="text-[#5A6B7D]">
                · {f}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-4">
            <div className="border-t border-[#DCE5EE] pt-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5A6B7D]">
                Direct Owner / Dealer Desk
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#0B1B2B]">
                Share plot no., location, asking price &amp; payment status
              </p>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <Button variant="whatsapp-outline" className="w-full" asChild>
                <a
                  href={listing.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Have a matching plot? Share on WhatsApp</span>
                </a>
              </Button>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-[#5A6B7D]">
                  {listing.postedLabel}
                </span>
                <Link
                  href={`/properties/${listing.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E6FD9] hover:underline"
                >
                  Details <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

  const flagChips: { label: string; variant: "blue" | "gold" | "default" }[] =
    [];
  if (listing.flags.installment)
    flagChips.push({ label: "Installments", variant: "blue" });
  if (listing.flags.possession)
    flagChips.push({ label: "Possession", variant: "blue" });
  if (listing.flags.corner)
    flagChips.push({ label: "Corner", variant: "gold" });
  if (listing.flags.furnished)
    flagChips.push({ label: "Furnished", variant: "blue" });

  // Ensure every card has concise context tags from its factual features
  if (flagChips.length === 0) {
    flagChips.push({
      label: PROPERTY_TYPE_LABELS[listing.propertyType],
      variant: "default",
    });
    if (listing.features[0]) {
      flagChips.push({ label: listing.features[0], variant: "default" });
    }
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-[#DCE5EE] bg-white transition-all duration-150 hover:border-[#1E6FD9]/40 hover:shadow-md">
      {/* Top navy blueprint band (~88px) */}
      <div className="bg-blueprint flex h-[88px] items-center justify-between gap-3 px-5 text-white">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#18A0E0]">
            {listing.purpose === "rent" ? "For Rent" : "For Sale"} ·{" "}
            {PROPERTY_TYPE_LABELS[listing.propertyType]}
          </p>
          <p className="mt-1 truncate text-xs font-semibold uppercase tracking-wider text-white">
            {listing.projectEyebrow}
          </p>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
          <PropertyTypeIcon
            type={listing.propertyType}
            className="h-5 w-5 text-white"
          />
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {flagChips.slice(0, 3).map((chip) => (
            <Badge key={chip.label} variant={chip.variant}>
              {chip.label}
            </Badge>
          ))}
        </div>

        <h3 className="font-serif text-lg font-semibold leading-snug tracking-tight text-[#0B1B2B] line-clamp-2">
          <Link
            href={`/properties/${listing.slug}`}
            className="hover:text-[#1E6FD9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0] rounded"
          >
            {listing.title}
          </Link>
        </h3>

        <p className="mt-1 text-xs text-[#5A6B7D] truncate">
          {listing.location}
        </p>

        {/* Spec row */}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#0B1B2B] tabular-nums">
          {listing.sizeLabel && (
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5 text-[#1E6FD9]" />
              {listing.sizeLabel}
            </span>
          )}
          {listing.beds !== null && (
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="h-3.5 w-3.5 text-[#1E6FD9]" />
              {listing.beds} Bed
            </span>
          )}
          {listing.baths !== null && (
            <span className="inline-flex items-center gap-1.5">
              <Bath className="h-3.5 w-3.5 text-[#1E6FD9]" />
              {listing.baths} Bath
            </span>
          )}
          {!listing.sizeLabel && listing.beds === null && listing.features[0] && (
            <span className="text-[#5A6B7D]">{listing.features[0]}</span>
          )}
        </div>

        {/* Hairline divider + Price + Actions */}
        <div className="mt-auto pt-4">
          <div className="border-t border-[#DCE5EE] pt-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5A6B7D]">
              {listing.priceHeading}
            </p>
            <p className="mt-0.5 font-sans text-xl font-bold tracking-tight text-[#0A2540] tabular-nums">
              {listing.priceKind === "invoice"
                ? "Invoice PKR 17 Crore"
                : listing.priceLabel}
            </p>
            {listing.installmentNote && (
              <p className="mt-0.5 text-xs font-medium text-[#1E6FD9] tabular-nums">
                {listing.installmentNote}
              </p>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button variant="whatsapp-outline" size="sm" asChild className="min-h-[42px]">
              <a
                href={listing.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild className="min-h-[42px]">
              <Link href={`/properties/${listing.slug}`}>
                <span>Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          <p className="mt-3 text-[11px] text-[#5A6B7D]">
            {listing.postedLabel}
          </p>
        </div>
      </div>
    </article>
  );
}
