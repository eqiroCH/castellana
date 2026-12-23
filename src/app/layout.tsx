import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import { headGate } from "@/components/hero/gate";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ActionBar } from "@/components/layout/ActionBar";
import { JsonLd, autoDealerJsonLd } from "@/components/layout/JsonLd";
import "@/styles/globals.css";

/**
 * One variable family: width 125 for headlines (the cut of the sign on the wall), width 100 for text and figures.
 * Own cut of Mona Sans (OFL), see scripts/build-font.py.
 */
const sans = localFont({
  src: "../fonts/castellana-sans.woff2",
  weight: "400 620",
  declarations: [{ prop: "font-stretch", value: "100% 125%" }],
  variable: "--font-castellana",
  display: "swap",
});

const homeTitle = `${site.name}: Sportwagen in Thalwil am Zürichsee`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: homeTitle, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", locale: "de_CH", siteName: site.name, title: homeTitle, description: site.description },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#15191b",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de-CH" data-scroll-behavior="smooth" className={sans.variable} suppressHydrationWarning>
      <head>
        {/* Decides before first paint: drive-in film, hero variant, scroll scene, review markers. */}
        <script dangerouslySetInnerHTML={{ __html: headGate }} />
      </head>
      <body className="min-h-dvh">
        <a href="#main" className="skip-link">
          Zum Inhalt springen
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <ActionBar />
        <JsonLd data={autoDealerJsonLd()} />
      </body>
    </html>
  );
}
