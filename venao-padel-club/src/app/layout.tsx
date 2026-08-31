import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/big-shoulders-display";
import "./globals.css";
import { brand, coordinates } from "@/lib/config";

const siteUrl = "https://venaopadelclub.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Venao Padel Club — Padel in Playa Venao, Panama",
    template: "%s | Venao Padel Club",
  },
  description:
    "Venao Padel Club is the padel court, community and lessons hub of Playa Venao, Panama. Book a court, join Padel Kids, or take lessons with Agustin — all via WhatsApp.",
  keywords: [
    "Padel Playa Venao",
    "Padel in Playa Venao",
    "Padel Panama",
    "Padel court Playa Venao",
    "Padel lessons Playa Venao",
    "Padel Kids Playa Venao",
    "Things to do Playa Venao",
    "Sports Playa Venao",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Venao Padel Club — Padel in Playa Venao, Panama",
    description:
      "Play padel, take lessons and join the community at Venao Padel Club, Playa Venao. Book your court on WhatsApp.",
    url: siteUrl,
    siteName: brand.name,
    images: [{ url: "/images/action-smash.jpg", width: 1536, height: 2304 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Venao Padel Club — Padel in Playa Venao, Panama",
    description:
      "Play padel, take lessons and join the community at Venao Padel Club, Playa Venao.",
    images: ["/images/action-smash.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: brand.name,
  description:
    "Padel club offering court rentals, adult lessons and kids lessons in Playa Venao, Panama.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Playa Venao",
    addressCountry: "PA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: coordinates.lat,
    longitude: coordinates.lng,
  },
  telephone: "+507 6928-7556",
  sport: "Padel",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-sand text-ink">{children}</body>
    </html>
  );
}
