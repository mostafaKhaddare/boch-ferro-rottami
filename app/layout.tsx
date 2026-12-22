import type { Metadata } from "next";
import "./globals.css";
import { business, getPhoneNumber, getWhatsAppUrl, hasWhatsApp } from "@/lib/constants";
import { GTM_ID } from "@/lib/gtm";
import GoogleTagManager from "@/components/GoogleTagManager";
import WhatsAppButton from "@/components/WhatsAppButton";
import CallButton from "@/components/CallButton";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: "BOCH FERRO ROTTAMI | Recupero e Commercio Rottami Metallici",
    template: "%s | BOCH FERRO ROTTAMI"
  },
  description:
    "BOCH FERRO ROTTAMI: recupero e commercio di rottami ferrosi e metalli non ferrosi. Scopri i servizi dedicati ad aziende e privati.",
  applicationName: "BOCH FERRO ROTTAMI",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"]
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "DpMjB0T5x_tUthToHe_m7h5C2fNmQtRigagMM8oQYi4"
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: business.name,
    url: "/",
    title: "BOCH FERRO ROTTAMI | Recupero e Commercio Rottami Metallici",
    description:
      "Recupero e commercio di rottami ferrosi e metalli non ferrosi per aziende e privati.",
    images: [{ url: "/images/og/default.webp", width: 1200, height: 630, alt: "Recupero rottami metallici" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "BOCH FERRO ROTTAMI | Recupero e Commercio Rottami Metallici",
    description:
      "Recupero e commercio di rottami ferrosi e metalli non ferrosi per aziende e privati.",
    images: ["/images/og/default.webp"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const siteUrl = business.siteUrl.replace(/\/$/, "");
  const phoneNumber = getPhoneNumber();
  const telephone = phoneNumber ? `+${phoneNumber}` : undefined;
  // Un solo soggetto per l'attività: le altre pagine lo richiamano tramite @id.
  const businessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#business`,
    name: business.name,
    ...(business.legalName ? { legalName: business.legalName } : {}),
    url: siteUrl,
    description: "Ritiro, recupero, selezione e acquisto di rottami metallici per privati, aziende, officine, cantieri e aziende agricole.",
    logo: `${siteUrl}/images/boch-logo.png`,
    image: `${siteUrl}/images/og/default.webp`,
    email: business.email,
    ...(telephone ? { telephone } : {}),
    ...(business.address
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: business.address,
            addressLocality: business.city || undefined,
            postalCode: business.postalCode || undefined,
            addressRegion: business.region || undefined,
            addressCountry: "IT"
          }
        }
      : {}),
    ...(business.vat ? { vatID: business.vat } : {}),
    areaServed: business.areas.map((name) => ({ "@type": "City", name })),
    knowsAbout: business.materials.map((material) => material.name)
  };

  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: business.name,
    url: business.siteUrl,
    inLanguage: "it-IT",
    publisher: { "@id": `${siteUrl}/#business` }
  };

  return (
    <html lang="it">
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <GoogleTagManager />
        <a href="#contenuto" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-[#ffc400] focus:px-4 focus:py-2 focus:font-black focus:text-black">
          Salta al contenuto
        </a>
        <Navbar />
        <main id="contenuto" className="pb-16 md:pb-0">{children}</main>
        <Footer />
        <WhatsAppButton />
        <CallButton />
        <div className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-2 border-t border-white/10 bg-black/95 p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
          <a href="tel:+393931386963" className="focus-ring flex min-h-12 items-center justify-center bg-[#ffc400] px-3 text-center text-xs font-black text-black sm:text-sm">
            CHIAMA
          </a>
          {hasWhatsApp() ? (
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="focus-ring flex min-h-12 items-center justify-center border border-[#ffc400] bg-black px-4 text-sm font-black text-white">
              WHATSAPP
            </a>
          ) : null}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
      </body>
    </html>
  );
}
