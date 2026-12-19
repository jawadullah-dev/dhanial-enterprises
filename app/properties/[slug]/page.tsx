import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Camera,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Maximize2,
  Phone,
} from "lucide-react";
import {
  ACTIVE_LISTINGS,
  PROPERTY_TYPE_LABELS,
  getListingBySlug,
  getSimilarListings,
} from "@/data/listings";
import { SITE } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ListingCard } from "@/components/listing-card";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { PropertyTypeIcon } from "@/components/icons/property-type-icon";

export function generateStaticParams() {
  return ACTIVE_LISTINGS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) {
    return { title: "Listing Not Found" };
  }
  return {
    title: `${listing.title} — ${listing.location}`,
    description: `${listing.title} in ${listing.location}. ${listing.priceLabel}. Contact ${SITE.representative} (${SITE.phoneDisplay}) at ${SITE.name}.`,
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) notFound();

  const similar = getSimilarListings(listing, 3);
  const areaMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    listing.location
  )}`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Properties",
        item: `${SITE.url}/properties`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: listing.title,
        item: `${SITE.url}/properties/${listing.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Wide navy header band */}
      <section className="bg-blueprint py-10 sm:py-14 text-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <Link
            href={`/properties?purpose=${listing.purpose}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/75 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to listings</span>
          </Link>

          <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#18A0E0]">
                  {listing.projectEyebrow}
                </span>
                <span className="text-white/40">·</span>
                <span className="text-xs text-white/70">
                  {listing.postedLabel}
                </span>
              </div>
              <h1 className="mt-2 font-serif text-2xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                {listing.title}
              </h1>
              <p className="mt-2.5 flex items-center gap-2 text-sm text-white/80">
                <MapPin className="h-4 w-4 shrink-0 text-[#18A0E0]" />
                <span>{listing.location}</span>
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
              <PropertyTypeIcon
                type={listing.propertyType}
                className="h-8 w-8 text-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Sidebar */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Details Column */}
            <div className="lg:col-span-8 space-y-8">
              {/* Price & Flags Card */}
              <div className="rounded-xl border border-[#DCE5EE] bg-[#F3F7FB] p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5A6B7D]">
                      {listing.priceHeading}
                    </p>
                    <p className="mt-1 font-sans text-2xl font-bold tracking-tight text-[#0A2540] sm:text-3xl tabular-nums">
                      {listing.priceLabel}
                    </p>
                    {listing.installmentNote && (
                      <p className="mt-1 text-sm font-medium text-[#1E6FD9] tabular-nums">
                        {listing.installmentNote}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="default">
                      {listing.purpose === "rent"
                        ? "For Rent"
                        : listing.purpose === "wanted"
                        ? "Required"
                        : "For Sale"}
                    </Badge>
                    <Badge variant="outline">
                      {PROPERTY_TYPE_LABELS[listing.propertyType]}
                    </Badge>
                    {listing.flags.installment && (
                      <Badge variant="blue">Installments</Badge>
                    )}
                    {listing.flags.possession && (
                      <Badge variant="blue">Possession</Badge>
                    )}
                    {listing.flags.corner && (
                      <Badge variant="gold">Corner</Badge>
                    )}
                    {listing.flags.furnished && (
                      <Badge variant="blue">Furnished</Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Spec Grid */}
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#0B1B2B]">
                  Key Specifications
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="rounded-xl border border-[#DCE5EE] bg-white p-4">
                    <p className="text-xs text-[#5A6B7D]">Property Type</p>
                    <p className="mt-1 text-sm font-semibold text-[#0B1B2B]">
                      {PROPERTY_TYPE_LABELS[listing.propertyType]}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#DCE5EE] bg-white p-4">
                    <p className="text-xs text-[#5A6B7D]">Area / Size</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#0B1B2B] tabular-nums">
                      <Maximize2 className="h-4 w-4 text-[#1E6FD9]" />
                      <span>{listing.sizeLabel ?? "On request"}</span>
                    </p>
                  </div>
                  {listing.beds !== null && (
                    <div className="rounded-xl border border-[#DCE5EE] bg-white p-4">
                      <p className="text-xs text-[#5A6B7D]">Bedrooms</p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#0B1B2B] tabular-nums">
                        <BedDouble className="h-4 w-4 text-[#1E6FD9]" />
                        <span>{listing.beds}</span>
                      </p>
                    </div>
                  )}
                  {listing.baths !== null && (
                    <div className="rounded-xl border border-[#DCE5EE] bg-white p-4">
                      <p className="text-xs text-[#5A6B7D]">Bathrooms</p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#0B1B2B] tabular-nums">
                        <Bath className="h-4 w-4 text-[#1E6FD9]" />
                        <span>{listing.baths}</span>
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Feature Chips */}
              {listing.features.length > 0 && (
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#0B1B2B]">
                    Property Highlights
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {listing.features.map((feat) => (
                      <span
                        key={feat}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE5EE] bg-[#F3F7FB] px-3 py-2 text-sm font-medium text-[#0B1B2B]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#1E6FD9]" />
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Location, Landmarks & Area Map Link */}
              <div className="rounded-xl border border-[#DCE5EE] bg-white p-6 space-y-3">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-[#0B1B2B]">
                      Location &amp; Surroundings
                    </h2>
                    <p className="mt-1 text-sm text-[#5A6B7D]">
                      {listing.location}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={areaMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>View area on map</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                </div>

                {listing.landmarks.length > 0 && (
                  <p className="border-t border-[#DCE5EE] pt-3 text-sm text-[#0B1B2B]">
                    <span className="font-semibold text-[#5A6B7D]">
                      Nearby landmarks:{" "}
                    </span>
                    {listing.landmarks.join(" · ")}
                  </p>
                )}
              </div>

              {/* Photos & Video on Request Card */}
              <div className="rounded-xl border border-[#DCE5EE] bg-[#F3F7FB] p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCE5EE] bg-white text-[#1E6FD9]">
                    <Camera className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#0B1B2B]">
                      Photos &amp; video available on request
                    </h3>
                    <p className="mt-1 text-sm text-[#5A6B7D]">
                      Message {SITE.representative} on WhatsApp for current site
                      photos, video walkthroughs, or transfer status.
                    </p>
                  </div>
                </div>
                <Button variant="whatsapp" asChild className="shrink-0">
                  <a
                    href={listing.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Request on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* Sticky Enquiry Card (Desktop) */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 rounded-xl border border-[#DCE5EE] bg-white p-6 shadow-sm space-y-5">
                <div className="border-b border-[#DCE5EE] pb-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1E6FD9]">
                    Direct Property Desk
                  </p>
                  <h2 className="mt-1 font-serif text-xl font-semibold text-[#0B1B2B]">
                    {SITE.representative}
                  </h2>
                  <p className="text-xs text-[#5A6B7D]">
                    {SITE.name} · {SITE.shortAddress}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <Button variant="whatsapp" size="lg" className="w-full" asChild>
                    <a
                      href={listing.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      <span>
                        {listing.purpose === "wanted"
                          ? "Share Matching Plot"
                          : "WhatsApp for Details"}
                      </span>
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" className="w-full" asChild>
                    <a href={SITE.phoneHref}>
                      <Phone className="h-4 w-4 text-[#1E6FD9]" />
                      <span className="tabular-nums">
                        Call {SITE.phoneDisplay}
                      </span>
                    </a>
                  </Button>
                </div>

                <div className="rounded-lg bg-[#F3F7FB] p-3.5 text-xs leading-relaxed text-[#5A6B7D]">
                  {SITE.disclaimer}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Similar Listings */}
      {similar.length > 0 && (
        <section className="bg-[#F3F7FB] py-14 border-t border-[#DCE5EE]">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
            <h2 className="font-serif text-2xl font-semibold text-[#0B1B2B]">
              Similar Listings
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {similar.map((item) => (
                <ListingCard key={item.id} listing={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
