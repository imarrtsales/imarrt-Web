import type { Metadata, Viewport } from "next";
import { Dancing_Script, Poppins, } from "next/font/google";
import "./globals.css";
import ScrollTop from "@/helper/ScrollTop";
import { SITE } from "@/helper/site";


const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dancing",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "readymade garments Tirupur",
    "garment manufacturer Tirupur",
    "garment exporter India",
    "knitwear manufacturer",
    "wholesale garments supplier",
    "kids wear manufacturer",
    "infant wear wholesale",
    "private label clothing manufacturer",
    "custom t-shirt manufacturer",
    "uniform manufacturer Tirupur",
    "bulk garments supplier",
    "iMarrt",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Apparel & Clothing",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: "en_IN",
    images: [
      {
        url: SITE.ogImage,
        width: 1200,
        height: 630,
        alt: "iMarrt – Premium readymade garments from Tirupur, India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [SITE.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#F8E22A",
  width: "device-width",
  initialScale: 1,
};

// Structured data (schema.org) so Google understands the business:
// name, logo, address, phone numbers and social profiles.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/icon.png`,
      image: `${SITE.url}${SITE.ogImage}`,
      description: SITE.description,
      telephone: SITE.phones[0],
      email: SITE.emails[0],
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.address.street,
        addressLocality: SITE.address.locality,
        addressRegion: SITE.address.region,
        postalCode: SITE.address.postalCode,
        addressCountry: SITE.address.country,
      },
      hasMap: SITE.mapUrl,
      areaServed: "Worldwide",
      knowsAbout: [
        "Readymade garments",
        "Knitwear",
        "Children's wear",
        "Infant wear",
        "Private label clothing",
        "Uniforms",
        "Garment export",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: SITE.phones[0],
          email: SITE.emails[1],
          areaServed: "Worldwide",
          availableLanguage: ["English", "Tamil", "Hindi"],
        },
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: SITE.phones[1],
          email: SITE.emails[0],
        },
      ],
      sameAs: [SITE.social.instagram],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${dancingScript.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <ScrollTop />
      </body>
    </html>
  );
}
