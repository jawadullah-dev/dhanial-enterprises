import type { Metadata } from "next";
import { Source_Serif_4, Inter } from "next/font/google";
import "./globals.css";
import { IS_DEMO, SITE } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingCta } from "@/components/floating-cta";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-source-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default:
      "Dhanial Enterprises | DHA Islamabad Real Estate Consultants — Plots, Apartments & Commercial Investment",
    template: "%s | Dhanial Enterprises",
  },
  description:
    "Authorised DHA dealer guidance in Sector J, DHA Phase 2, Islamabad for plots, commercial investment, Askari Heights apartments, and overseas Pakistani property services.",
  keywords: [
    "DHA Phase 2 property dealer",
    "Askari Heights apartment for sale Islamabad",
    "Margalla Enclave plots",
    "DHA Margalla Orchard commercial plots",
    "commercial plot DHA Phase 5",
    "DHA Expressway commercial plot installments",
    "Dhanial Enterprises",
  ],
  icons: {
    icon: SITE.logoPath,
    apple: SITE.logoPath,
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: SITE.name,
    title:
      "Dhanial Enterprises | DHA Islamabad Real Estate Consultants — Plots, Apartments & Commercial Investment",
    description:
      "Authorised DHA dealer guidance for plots, houses, apartments and commercial investment in DHA Islamabad.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE.name} — ${SITE.descriptor}`,
      },
    ],
  },
  robots: IS_DEMO
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

const realEstateAgentJsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: SITE.name,
  description:
    "Real Estate Consultants & Builders in Sector J, DHA Phase 2, Islamabad — DHA plots, commercial investment, Askari Heights apartments, and overseas Pakistani desk.",
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Office No. 2, 1st Floor, Jahangir Plaza, Street 22, Jinnah Avenue, Sector J, DHA Phase 2",
    addressLocality: "Islamabad",
    postalCode: "44000",
    addressCountry: "PK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE.coordinates.lat,
    longitude: SITE.coordinates.lng,
  },
  sameAs: [SITE.socials.facebook, SITE.socials.instagram],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "09:00",
      closes: "19:30",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#0B1B2B]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(realEstateAgentJsonLd),
          }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingCta />
      </body>
    </html>
  );
}
