import type { Metadata, Viewport } from "next";
import Script from "next/script";
import Footer from "./components/Footer";
import { Geist, Geist_Mono, Pacifico } from "next/font/google";
import "./globals.css";
import { JsonLd, companyId } from "./components/StructuredData";

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-pacifico",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  icons: { icon: "/favicon.ico" },
  metadataBase: new URL("https://umovex.com"),
  title: "Orlando Movers | Local Moving Company | UMOVEX",
  description:
    "Affordable Orlando movers — $150/hour for 2 professional movers and a 22-foot truck. Licensed & insured. 2-hour minimum. No deposit or hidden fees.",
  openGraph: {
    title: "Orlando Movers | Local Moving Company | UMOVEX",
    description:
      "Affordable Orlando movers — $150/hour for 2 professional movers and a 22-foot truck. Licensed & insured. 2-hour minimum. No deposit or hidden fees.",
    url: "https://umovex.com",
    siteName: "UMOVEX",
    images: [
      {
        url: "/work-gallery/umovex26.webp",
        width: 960,
        height: 1280,
        alt: "UMOVEX movers beside their truck",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    description: "Affordable Orlando movers — $150/hour for 2 professional movers and a 22-foot truck. Licensed & insured. 2-hour minimum. No deposit or hidden fees.",
    title: "Orlando Movers | Local Moving Company | UMOVEX",
    images: ["/work-gallery/umovex26.webp"],
  },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-TK3RWLECG9";
const ADS_ID = process.env.NEXT_PUBLIC_ADS_ID || "AW-17184627515";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pacifico.variable} antialiased`}
      >
        {/* Google Analytics / Google Ads base tag */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
            ${ADS_ID ? `gtag('config', '${ADS_ID}');` : ""}
          `}
        </Script>

        {/* Call click tracking */}
        <Script id="call-tracking" strategy="afterInteractive">
          {`
            document.addEventListener('click', function (e) {
              var target = e.target;
              var link = target && target.closest ? target.closest('a[href^="tel:"]') : null;
              if (!link) return;

              if (typeof window.gtag === 'function') {
                window.gtag('event', 'call_click', {
                  event_category: 'engagement',
                  event_label: 'Phone Call'
                });
              }
            });
          `}
        </Script>

        {/* Schema */}
        <JsonLd id="schema-moving-company" data={{
            "@context": "https://schema.org",
            "@type": "MovingCompany",
            "@id": companyId,
            name: "UMOVEX",
            alternateName: "U-MOVEX",
            legalName: "MIAXON LLC",
            identifier: "Florida Moving Registration #IM4023",
            url: "https://umovex.com",
            logo: "https://umovex.com/logo.webp",
            image: ["https://umovex.com/work-gallery/umovex26.webp"],
            telephone: "+14075579119",
            priceRange: "$$",
            description:
              "Trusted local movers in Orlando, FL specializing in apartment, home, residential, and office moving, with packing, loading, and unloading services.",
            address: {
              "@type": "PostalAddress",
              streetAddress: "820 Main Lane",
              addressLocality: "Orlando",
              addressRegion: "FL",
              postalCode: "32801",
              addressCountry: "US",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 28.531699552517367,
              longitude: -81.37770382883488,
            },
            areaServed: [
              { "@type": "City", name: "Orlando" },
              { "@type": "Place", name: "Downtown Orlando" },
              { "@type": "Place", name: "Winter Park" },
              { "@type": "Place", name: "Dr. Phillips" },
              { "@type": "AdministrativeArea", name: "Central Florida" },
            ],
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ],
                opens: "07:00",
                closes: "23:00",
              },
            ],
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+14075579119",
              contactType: "customer service",
              areaServed: "US",
              availableLanguage: ["English"],
            },
            sameAs: [
              "https://www.facebook.com/profile.php?id=61576221543424",
              "https://www.tiktok.com/@umovex",
              "https://youtube.com/@daniil-v6g8r?si=Wjmdpk4nXguuLggQ",
              "https://www.yelp.com/biz/u-movex-orlando-2",
              "https://maps.app.goo.gl/qCC1fSjMrVBGvbRa6?g_st=ic"
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Moving Services",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Local Moving",
                    provider: { "@id": companyId },
                    serviceType: "Local Moving",
                    areaServed: "Orlando, FL",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Apartment Moving",
                    provider: { "@id": companyId },
                    serviceType: "Apartment Moving",
                    areaServed: "Orlando, FL",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Home Moving",
                    provider: { "@id": companyId },
                    serviceType: "Residential Moving",
                    areaServed: "Orlando, FL",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Office Moving",
                    provider: { "@id": companyId },
                    serviceType: "Office Moving",
                    areaServed: "Orlando, FL",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Packing Services",
                    provider: { "@id": companyId },
                    serviceType: "Packing Services",
                    areaServed: "Orlando, FL",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Loading and Unloading",
                    provider: { "@id": companyId },
                    serviceType: "Loading and Unloading",
                    areaServed: "Orlando, FL",
                  },
                },
              ],
            },
        }} />

        {children}
        <Footer />
      </body>
    </html>
  );
}