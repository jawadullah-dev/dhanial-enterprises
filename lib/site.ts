export const SHOW_AUTHORIZATION_CLAIMS = true;

export const IS_DEMO = process.env.NEXT_PUBLIC_DEMO === "true";

export const SITE = {
  name: "Dhanial Enterprises",
  legalName: "Dhanial Enterprises®",
  descriptor: "Real Estate Consultants & Builders",
  representative: "Bilal Ahmad",
  taglines: {
    primary: "Your Trusted Real Estate Partner",
    commitment: "Your Trust, Our Commitment",
    action: "Buy | Sell | Invest With Confidence",
  },
  phone: "+92 330 5656560",
  phoneDisplay: "0330-5656560",
  phoneHref: "tel:+923305656560",
  landline: "+92 51 5418299",
  landlineDisplay: "051-5418299",
  landlineHref: "tel:+92515418299",
  email: "dhanialenterprises@yahoo.com",
  emailHref: "mailto:dhanialenterprises@yahoo.com",
  whatsappNumber: "923305656560",
  whatsappUrl: "https://wa.me/923305656560",
  address:
    "Office No. 2, 1st Floor, Jahangir Plaza, Street 22, Jinnah Avenue, Sector J, DHA Phase 2, Islamabad 44000",
  shortAddress: "Sector J, DHA Phase 2, Islamabad",
  coordinates: {
    lat: 33.535593,
    lng: 73.170441,
  },
  mapsEmbedUrl:
    "https://www.google.com/maps?q=33.535593,73.170441&z=17&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=33.535593,73.170441",
  hours: [
    { days: "Sunday – Thursday", hours: "9:00 AM – 6:00 PM" },
    { days: "Saturday", hours: "9:00 AM – 7:30 PM" },
    { days: "Friday", hours: "Please call" },
  ],
  socials: {
    facebook: "https://www.facebook.com/dhanialenterprises",
    instagram: "https://www.instagram.com/dhanialenterprises",
  },
  logoPath: "/images/dhanial-logo-profile.jpg",
  disclaimer:
    "Prices and availability change — please confirm with our team on WhatsApp before making a decision.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.dhanialenterprises.com",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${SITE.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildListingWhatsAppUrl(
  title: string,
  location: string,
  price: string
): string {
  const msg = `Assalam o Alaikum, mujhe is property ki details chahiye: ${title}, ${location} (${price})`;
  return buildWhatsAppUrl(msg);
}
