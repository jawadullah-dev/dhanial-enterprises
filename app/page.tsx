import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Clock,
  Globe2,
  Home as HomeIcon,
  KeyRound,
  LandPlot,
  MapPin,
  Phone,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  ACTIVE_LISTINGS,
  COLLECTIONS,
  FEATURED_LISTINGS,
  INSTALLMENT_LISTINGS,
  WANTED_LISTINGS,
  getAreaCounts,
} from "@/data/listings";
import { SHOW_AUTHORIZATION_CLAIMS, SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ListingCard } from "@/components/listing-card";
import { HeroSearch } from "@/components/hero-search";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

const SERVICES = [
  {
    title: "Residential Plots",
    description:
      "5 Marla, 10 Marla, and 1 Kanal residential plots across DHA Phase 2, Phase 5, Phase 6, and Margalla Enclave.",
    icon: LandPlot,
    href: "/properties?purpose=sale&type=plot",
  },
  {
    title: "Commercial Plots & Investment",
    description:
      "Expressway commercial frontage, Margalla Enclave C14, Walk Commercial, and Sector D/J investment opportunities.",
    icon: TrendingUp,
    href: "/collections/commercial-investment",
  },
  {
    title: "Houses & Designer Homes",
    description:
      "1 Kanal designer homes and multi-generation corner residences in DHA Phase 2 and DHA Phase 5.",
    icon: HomeIcon,
    href: "/properties?purpose=sale&type=house",
  },
  {
    title: "Askari Heights Apartments",
    description:
      "3 and 4-bedroom apartments for sale and rent in Askari Heights 4, Askari Heights 5, and Askari 15 Tower 1.",
    icon: Building2,
    href: "/collections/askari-heights",
  },
  {
    title: "Furnished Daily-Rent Apartments",
    description:
      "Fully furnished 1, 2, and 3-bedroom apartments with lounge for daily, short-stay, and long-stay in Sector E, DHA Phase 2.",
    icon: KeyRound,
    href: "/collections/furnished-stays",
  },
  {
    title: "Overseas Pakistani Desk",
    description:
      "Dedicated guidance for overseas Pakistanis buying, selling, or investing in DHA Islamabad with transparent verification.",
    icon: Globe2,
    href: "/overseas",
  },
];

const WHY_US = [
  {
    title: "Verified options",
    description:
      "Properties shortlisted against current market availability and direct owner or dealer confirmation.",
  },
  {
    title: "Transparent deals",
    description:
      "Clear demand, invoice, and down-payment breakdowns before you commit to a token or transfer.",
  },
  {
    title: "Installment-plan guidance",
    description:
      "Structured 2-year quarterly and 3-year commercial installment options across Margalla Enclave, Margalla Orchard, and DHA Phase 6.",
  },
  {
    title: "Site visits arranged",
    description:
      "On-ground inspections across DHA Phase 2, Phase 5, Phase 6, Askari Heights, and Margalla Enclave.",
  },
  {
    title: "One WhatsApp number for every listing",
    description: `Direct access to ${SITE.representative} (${SITE.phoneDisplay}) with prefilled property details.`,
  },
];

const FAQS = [
  {
    q: "Can overseas Pakistanis buy/sell through you?",
    a: "Yes — national and international clients are our core focus; message on WhatsApp and we will share verified options and next steps.",
  },
  {
    q: "Do you deal in installment plots?",
    a: "Yes, including Margalla Orchard Walk Commercial and Margalla Enclave commercial on 3-year plans (availability changes — confirm current options).",
  },
  {
    q: "Where is your office?",
    a: "Office No. 2, 1st Floor, Jahangir Plaza, Street 22, Sector J, DHA Phase 2, Islamabad.",
  },
  {
    q: "How do I book a site visit?",
    a: "Tap WhatsApp on any listing; the property name is prefilled.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function HomePage() {
  const latestThree = ACTIVE_LISTINGS.filter(
    (l) => l.purpose !== "wanted"
  ).slice(0, 3);
  const areaCounts = getAreaCounts();
  const uniqueAreas = Array.from(
    new Set(ACTIVE_LISTINGS.map((l) => l.areaGroup))
  );

  const trustItems = SHOW_AUTHORIZATION_CLAIMS
    ? [
        {
          label: "Authorised DHA Dealer",
          gold: true,
          icon: Award,
        },
        {
          label: "13+ Years of Trust & Experience",
          gold: false,
          icon: ShieldCheck,
        },
        {
          label: "DHA Phase 2 Office",
          gold: false,
          icon: MapPin,
        },
        {
          label: "Overseas Clients Welcome",
          gold: false,
          icon: Globe2,
        },
      ]
    : [
        {
          label: `${ACTIVE_LISTINGS.length} Active Listings`,
          gold: false,
          icon: Building2,
        },
        {
          label: "Verified Property Options",
          gold: false,
          icon: ShieldCheck,
        },
        {
          label: "DHA Phase 2 Office",
          gold: false,
          icon: MapPin,
        },
        {
          label: "Overseas Clients Welcome",
          gold: false,
          icon: Globe2,
        },
      ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. HERO (NAVY + BLUEPRINT GRID) */}
      <section className="bg-blueprint text-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#18A0E0]">
                  {SITE.name} — {SITE.descriptor}
                </p>
                <h1 className="mt-3 font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[44px]">
                  Your Trusted Real Estate Partner in DHA Islamabad
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                  {SHOW_AUTHORIZATION_CLAIMS
                    ? "Authorised DHA dealer guidance for plots, houses, apartments and commercial investment — for families in Pakistan and overseas Pakistanis alike."
                    : "Trusted real estate guidance for plots, houses, apartments and commercial investment — for families in Pakistan and overseas Pakistanis alike."}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button variant="whatsapp" size="lg" asChild>
                  <a
                    href={SITE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>
                      WhatsApp {SITE.representative} — {SITE.phoneDisplay}
                    </span>
                  </a>
                </Button>
                <Button variant="outline-light" size="lg" asChild>
                  <Link href="/properties">
                    <span>Browse Listings ({ACTIVE_LISTINGS.length})</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <HeroSearch areas={uniqueAreas} />
            </div>

            {/* Right: Latest listings panel (3 live rows) */}
            <aside className="lg:col-span-5">
              <div className="rounded-xl border border-white/15 bg-[#061A2E]/90 p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#18A0E0]">
                      Property Investment Desk
                    </p>
                    <h2 className="mt-0.5 font-serif text-lg font-semibold text-white">
                      Latest listings
                    </h2>
                  </div>
                  <Link
                    href="/properties"
                    className="text-xs font-semibold text-[#18A0E0] hover:underline"
                  >
                    View all →
                  </Link>
                </div>

                <div className="divide-y divide-white/10">
                  {latestThree.map((item) => (
                    <Link
                      key={item.id}
                      href={`/properties/${item.slug}`}
                      className="group flex items-start justify-between gap-4 py-4 transition-colors duration-150 hover:bg-white/[0.03] -mx-2 px-2 rounded-lg"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                          {item.areaGroup}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-white group-hover:text-[#18A0E0] line-clamp-2">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#18A0E0] tabular-nums">
                          {item.priceKind === "invoice"
                            ? "Invoice PKR 17 Crore"
                            : item.priceLabel}
                        </p>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-white/50 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#18A0E0]" />
                    </Link>
                  ))}
                </div>

                <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-3.5 text-xs text-white/75 flex items-center justify-between gap-3">
                  <span>{SITE.taglines.action}</span>
                  <span className="shrink-0 font-semibold text-white tabular-nums">
                    {ACTIVE_LISTINGS.length} Live
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section className="border-b border-[#DCE5EE] bg-[#F3F7FB] py-5">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-lg border border-[#DCE5EE] bg-white px-4 py-3"
                >
                  <Icon
                    className={
                      item.gold
                        ? "h-5 w-5 shrink-0 text-[#B8943F]"
                        : "h-5 w-5 shrink-0 text-[#1E6FD9]"
                    }
                  />
                  <span
                    className={
                      item.gold
                        ? "text-sm font-semibold text-[#0B1B2B]"
                        : "text-sm font-medium text-[#0B1B2B]"
                    }
                  >
                    {item.label}
                  </span>
                  {item.gold && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-[#B8943F]" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED 6 LISTINGS */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1E6FD9]">
                Featured Inventory
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[#0B1B2B] sm:text-3xl">
                Selected DHA Islamabad Properties
              </h2>
            </div>
            <Button variant="outline" asChild>
              <Link href="/properties">
                <span>View all listings ({ACTIVE_LISTINGS.length})</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_LISTINGS.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. INVESTMENT DESK (NAVY BAND — INSTALLMENT PLANS) */}
      <section className="bg-blueprint py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#18A0E0]">
                Investment Desk
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Commercial &amp; Plot Installment Plans
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-white/75 sm:text-base">
                2-year quarterly and 3-year installment options in Margalla
                Enclave, DHA Margalla Orchard, and DHA Phase 6.
              </p>
            </div>
            <Button variant="outline-light" asChild>
              <Link href="/collections/installment-plans">
                <span>All installment options</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INSTALLMENT_LISTINGS.slice(0, 3).map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. COLLECTIONS TILES */}
      <section className="bg-[#F3F7FB] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1E6FD9]">
              Curated Desks
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[#0B1B2B] sm:text-3xl">
              Browse by Property Collection
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COLLECTIONS.map((col) => {
              const count = ACTIVE_LISTINGS.filter(col.filter).length;
              return (
                <Link
                  key={col.slug}
                  href={`/collections/${col.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-[#DCE5EE] bg-white p-5 transition-all duration-150 hover:border-[#1E6FD9]/40 hover:shadow-md"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1E6FD9]">
                      {col.eyebrow}
                    </span>
                    <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#0B1B2B] group-hover:text-[#1E6FD9]">
                      {col.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5A6B7D] line-clamp-3">
                      {col.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#DCE5EE] pt-3 text-xs font-semibold text-[#0A2540]">
                    <span className="tabular-nums">{count} listings</span>
                    <ArrowRight className="h-4 w-4 text-[#1E6FD9] transition-transform duration-150 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. WANTED BOARD STRIP */}
      {WANTED_LISTINGS.length > 0 && (
        <section className="bg-white py-14 border-y border-[#DCE5EE]">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
            <div className="rounded-xl border border-[#DCE5EE] bg-[#F3F7FB] p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2">
                    <Badge variant="gold">Client Requirement</Badge>
                    <span className="text-xs font-medium text-[#5A6B7D]">
                      {WANTED_LISTINGS[0].postedLabel}
                    </span>
                  </div>
                  <h2 className="mt-2 font-serif text-xl font-semibold text-[#0B1B2B] sm:text-2xl">
                    Wanted: {WANTED_LISTINGS[0].title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#5A6B7D]">
                    {WANTED_LISTINGS[0].location} ·{" "}
                    {WANTED_LISTINGS[0].features.join(" · ")}
                  </p>
                </div>
                <div className="flex flex-col gap-2.5 sm:flex-row shrink-0">
                  <Button variant="whatsapp" asChild>
                    <a
                      href={WANTED_LISTINGS[0].whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Have a matching plot?</span>
                    </a>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/sell">Post a requirement</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. SERVICES (6 CARDS) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1E6FD9]">
                Our Advisory
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[#0B1B2B] sm:text-3xl">
                Real Estate &amp; Investment Services
              </h2>
            </div>
            <Button variant="outline" asChild>
              <Link href="/services">Explore all services</Link>
            </Button>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link
                  key={svc.title}
                  href={svc.href}
                  className="group rounded-xl border border-[#DCE5EE] bg-white p-6 transition-all duration-150 hover:border-[#1E6FD9]/40 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3F7FB] text-[#1E6FD9] border border-[#DCE5EE]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#0B1B2B] group-hover:text-[#1E6FD9]">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A6B7D]">
                    {svc.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. AREAS TILES WITH LIVE COUNTS */}
      <section className="bg-[#F3F7FB] py-16 sm:py-20 border-t border-[#DCE5EE]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1E6FD9]">
              Islamabad Coverage
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[#0B1B2B] sm:text-3xl">
              Featured Areas
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {areaCounts.map(({ area, count }) => (
              <Link
                key={area}
                href={`/properties?area=${encodeURIComponent(area)}`}
                className="group flex items-center justify-between rounded-xl border border-[#DCE5EE] bg-white p-5 transition-all duration-150 hover:border-[#1E6FD9]/40 hover:shadow-md"
              >
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#0B1B2B] group-hover:text-[#1E6FD9]">
                    {area}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#5A6B7D] tabular-nums">
                    {count} {count === 1 ? "listing" : "listings"} available
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#1E6FD9] transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. OVERSEAS DESK BAND */}
      <section className="bg-blueprint-deep py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#18A0E0]">
                Overseas Pakistani Desk
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Investing from Abroad? Deal with One Verified Desk.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                National and international clients are our core focus. Message
                your budget and preferred area on WhatsApp — we share verified
                options and guide you through the next steps from shortlist to
                transfer.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button variant="whatsapp" size="lg" asChild>
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Message Overseas Desk</span>
                </a>
              </Button>
              <Button variant="outline-light" size="lg" asChild>
                <Link href="/overseas">How it works</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. WHY US (5 POINTS) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1E6FD9]">
                Why Dhanial Enterprises
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[#0B1B2B] sm:text-3xl">
                {SITE.taglines.commitment}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5A6B7D]">
                Based in Sector J, DHA Phase 2, we help buyers, sellers, and
                investors make transparent, verified property decisions across
                DHA Islamabad, Margalla Enclave, and DHA Margalla Orchard.
              </p>
            </div>
            <div className="lg:col-span-8 grid gap-4 sm:grid-cols-2">
              {WHY_US.map((point) => (
                <div
                  key={point.title}
                  className="rounded-xl border border-[#DCE5EE] bg-[#F3F7FB] p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E6FD9]" />
                    <div>
                      <h3 className="font-serif text-base font-semibold text-[#0B1B2B]">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#5A6B7D]">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. FAQ (4 Q&As) */}
      <section className="bg-[#F3F7FB] py-16 sm:py-20 border-t border-[#DCE5EE]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1E6FD9]">
              Common Questions
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[#0B1B2B] sm:text-3xl">
              Frequently Asked Questions
            </h2>

            <Accordion
              type="single"
              collapsible
              className="mt-6 rounded-xl border border-[#DCE5EE] bg-white px-5"
            >
              {FAQS.map((faq, idx) => (
                <AccordionItem
                  key={faq.q}
                  value={`faq-${idx}`}
                  className={idx === FAQS.length - 1 ? "border-b-0" : ""}
                >
                  <AccordionTrigger>{faq.q}</AccordionTrigger>
                  <AccordionContent>{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* 12. CONTACT CTA WITH MAP */}
      <section className="bg-white py-16 sm:py-20 border-t border-[#DCE5EE]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1E6FD9]">
                  Visit Our Office
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[#0B1B2B] sm:text-3xl">
                  Speak with {SITE.representative}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5A6B7D]">
                  {SITE.address}
                </p>
              </div>

              <div className="space-y-2.5 text-sm text-[#0B1B2B]">
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="h-4 w-4 text-[#1E6FD9]" />
                  <span>
                    Mobile: {SITE.phoneDisplay} · Landline: {SITE.landlineDisplay}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#1E6FD9]" />
                  <span>Sun–Thu 9:00 AM–6:00 PM · Sat 9:00 AM–7:30 PM</span>
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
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
                    Get directions
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 overflow-hidden rounded-xl border border-[#DCE5EE] bg-[#F3F7FB]">
              <iframe
                title="Dhanial Enterprises Office Location — Sector J, DHA Phase 2, Islamabad"
                src={SITE.mapsEmbedUrl}
                className="h-[300px] w-full border-0 sm:h-[340px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
