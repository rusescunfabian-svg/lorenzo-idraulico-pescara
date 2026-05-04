import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://idraulico-lorenzo-pescara.example";
const phoneE164 = "+393291341844";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lorenzo Di Giovannantonio | Idraulico ed elettricista a Pescara",
    template: "%s | Lorenzo Di Giovannantonio",
  },
  description:
    "Idraulico ed elettricista a Pescara: riparazioni idrauliche, impianti elettrici, certificazioni di conformità gas, sostituzione caldaie e consulenza Ecobonus. Interventi rapidi e professionali.",
  keywords: [
    "idraulico Pescara",
    "elettricista Pescara",
    "certificazione gas Pescara",
    "sostituzione caldaia Pescara",
    "Ecobonus caldaia",
    "riparazioni idrauliche",
  ],
  openGraph: {
    title: "Lorenzo Di Giovannantonio — Idraulico ed elettricista",
    description:
      "Affidabilità, competenza e passione in ogni intervento. Pescara e provincia.",
    locale: "it_IT",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Lorenzo Di Giovannantonio — Idraulico ed elettricista",
  description:
    "Servizi idraulici ed elettrici, certificazioni gas, sostituzione caldaie ed Ecobonus a Pescara.",
  url: siteUrl,
  telephone: phoneE164,
  areaServed: { "@type": "City", name: "Pescara" },
  priceRange: "€€",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${display.variable} ${sans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
