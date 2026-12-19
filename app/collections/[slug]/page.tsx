import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ACTIVE_LISTINGS, COLLECTIONS } from "@/data/listings";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { ListingCard } from "@/components/listing-card";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = COLLECTIONS.find((c) => c.slug === slug);
  if (!col) return { title: "Collection Not Found" };
  return {
    title: col.title,
    description: col.description,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = COLLECTIONS.find((c) => c.slug === slug);
  if (!collection) notFound();

  const items = ACTIVE_LISTINGS.filter(collection.filter);

  return (
    <>
      <section className="bg-blueprint py-12 sm:py-16 text-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#18A0E0]">
            {collection.eyebrow} · {items.length} Listings
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {collection.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            {collection.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="whatsapp" asChild>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Ask {SITE.representative} on WhatsApp</span>
              </a>
            </Button>
            <Button variant="outline-light" asChild>
              <Link href="/properties">
                <span>Browse all properties</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
