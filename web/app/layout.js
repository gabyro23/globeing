import { Archivo, Calistoga, Caveat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
// Guía v2 building blocks + new home page (loaded after globals so it wins ties).
import "./v2.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { getHeaderSearchCountries } from "../lib/headerSearchIndex";
import { SITE_NAME, SITE_URL, DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE } from "../lib/seo";

const calistoga = Calistoga({ subsets: ["latin"], weight: "400", variable: "--font-calistoga" });
// Guía de estilos v2: Archivo for the whole UI, Calistoga only for the logo,
// Caveat only for hand-written annotations.
const archivo = Archivo({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"], variable: "--font-archivo" });
const caveat = Caveat({ subsets: ["latin"], weight: "700", variable: "--font-caveat" });

const ADSENSE_CLIENT = "ca-pub-3926829518790042";

const HOME_TITLE = "Globeing — Compare Countries Side by Side";

// Site-wide defaults. Every other route overrides title/description (and,
// since Next.js does not merge these objects across segments, its own full
// openGraph/twitter) via `pageMetadata()` in lib/seo.js — see app/page.js
// and the other app/**/page.js|layout.js files.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "compare countries",
    "country comparison",
    "country statistics",
    "world data",
    "GDP by country",
    "population by country",
    "country rankings",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  openGraph: {
    title: HOME_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  // AdSense site verification (Google also checks ads.txt + the script below).
  other: {
    "google-adsense-account": ADSENSE_CLIENT,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`h-full ${calistoga.variable} ${archivo.variable} ${caveat.variable}`}>
      <head>
        {/* Google AdSense. Plain <script>, not next/script: AdSense rejects the
            data-nscript attribute next/script adds. Ads only get personalised
            once the visitor accepts in CookieYes (Consent Mode defaults below
            start as "denied"). */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Google Consent Mode v2 defaults: everything denied until the
            visitor accepts in the CookieYes banner (CookieYes then sends the
            "consent update"). Must run BEFORE CookieYes and GA. */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: 'denied',
              functionality_storage: 'denied',
              personalization_storage: 'denied',
              security_storage: 'granted',
              wait_for_update: 2000
            });
            gtag('set', 'ads_data_redaction', true);
            gtag('set', 'url_passthrough', true);
          `}
        </Script>
        {/* CookieYes CMP banner — loaded in <head> before anything else. */}
        <Script
          id="cookieyes"
          src="https://cdn-cookieyes.com/client_data/0c40cd6c4e8942e90f7bf5950d6e4c22/script.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-8S0DXNK24W"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-8S0DXNK24W');
          `}
        </Script>
        <SiteHeader searchCountries={getHeaderSearchCountries()} />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
