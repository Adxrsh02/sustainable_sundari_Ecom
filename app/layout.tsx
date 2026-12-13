import type { Metadata, Viewport } from "next";
import { Great_Vibes, Playfair_Display, Poppins } from "next/font/google";
import { CartAnnouncer } from "@/components/cart/CartAnnouncer";
import { ShopOverlays } from "@/components/cart/ShopOverlays";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ogImage } from "@/lib/images.generated";
import { jsonLdScript, organizationJsonLd } from "@/lib/jsonld";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, TAGLINE } from "@/lib/site";
import "./globals.css";

// Self-hosted at build time by next/font (WOFF2, display: swap, size-adjusted fallbacks => no CLS).
// Only the headline face is preloaded (h1 + wordmark).
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  variable: "--font-playfair",
  preload: true,
});
// latin-ext carries the ₹ glyph; unicode-range means that file is fetched only where ₹ appears.
const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-poppins",
  preload: false,
});
const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-great-vibes",
  preload: false,
});

const defaultTitle = `${SITE_NAME} | ${TAGLINE}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: defaultTitle, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: defaultTitle,
    description: SITE_DESCRIPTION,
    images: [
      { url: ogImage.src, width: ogImage.width, height: ogImage.height, alt: `${SITE_NAME} logo` },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: SITE_DESCRIPTION,
    images: [ogImage.src],
  },
};

export const viewport: Viewport = {
  themeColor: "#C2187A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${playfair.variable} ${poppins.variable} ${greatVibes.variable}`}
    >
      <body>
        {/* 8px probe at the top of the document; HeaderScrollState watches it for the header shadow. */}
        <div
          id="scroll-sentinel"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-2"
        />
        <SkipLink />
        <AnnouncementBar />
        <Header />
        <main id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <ShopOverlays />
        <CartAnnouncer />
        <SmoothScroll />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(organizationJsonLd()) }}
        />
      </body>
    </html>
  );
}
