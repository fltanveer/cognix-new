import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Onest, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { BookingProvider } from "@/components/booking/Booking";
import { ContactBubble } from "@/components/contact/ContactBubble";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CursorLabel } from "@/components/motion/CursorLabel";
import { ButtonGlow } from "@/components/motion/ButtonGlow";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { JsonLd } from "@/components/JsonLd";
import { siteGraph } from "@/lib/seo";

const onest = Onest({ variable: "--font-onest", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap", weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "AI Workflow Automation & Custom Software | Cognixlab",
    template: "%s | Cognixlab",
  },
  description:
    "AI workflow automation and custom software for growing companies in Boston and New York. Start with a fixed-price, two-week workflow assessment.",
  applicationName: site.name,
  publisher: site.legalName,
  openGraph: { type: "website", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image", site: "@Cognixlab" },
  // Search Console / Bing ownership tokens, set in Vercel env vars (no code change needed to verify).
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {}),
  },
  // Favicons come from src/app/icon.svg, favicon.ico and apple-icon.png (built by scripts/build-favicon.mjs).
};

export const viewport: Viewport = { themeColor: "#10120d", colorScheme: "dark" };

// Google Analytics 4. Loaded after the window load event so gtag.js (served from googletagmanager.com)
// never competes with first paint, LCP or hydration on mobile.
// Route changes in the App Router are tracked by GA4 enhanced measurement (browser history events).
const GA_ID = "G-S9BKSNVLET";
const gaInit = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`;

// Marks JS as available so reveal targets can start hidden. If hydration never hands them to GSAP, show them anyway.
const bootScript = `document.documentElement.classList.add('js');setTimeout(function(){document.querySelectorAll('[data-pending]').forEach(function(e){e.removeAttribute('data-pending')})},4000);`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${onest.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <JsonLd data={siteGraph()} />
      </head>
      {/* Extensions such as Grammarly add attributes to <body> before React loads; ignore only those. */}
      <body suppressHydrationWarning>
        <SmoothScroll>
          <BookingProvider>
            <SiteChrome header={<Header />} footer={<Footer />} extras={<><CursorLabel /><ButtonGlow /><ContactBubble /></>}>
              {children}
            </SiteChrome>
          </BookingProvider>
        </SmoothScroll>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
        <Script id="ga-init" strategy="lazyOnload">{gaInit}</Script>
      </body>
    </html>
  );
}
