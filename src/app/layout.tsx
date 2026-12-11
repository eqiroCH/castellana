import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { site } from "@/content/site";
import { introGate } from "@/components/intro/gate";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ActionBar } from "@/components/layout/ActionBar";
import { JsonLd, autoDealerJsonLd } from "@/components/layout/JsonLd";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "@/styles/globals.css";

/** One variable family for everything: width axis for wide headlines, tabular figures for data. */
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – Premium- & Sportwagen in Thalwil`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "de_CH",
    siteName: site.name,
    title: `${site.name} – Premium- & Sportwagen in Thalwil`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#e2e5e7",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de-CH" className={archivo.variable} suppressHydrationWarning>
      <head>
        {/* Enables reveal animations only when JS runs (see globals.css). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Decides before first paint whether the home's 3D car drives in (see components/intro/gate.ts). */}
        <script dangerouslySetInnerHTML={{ __html: introGate }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 bg-wall px-5 py-3 text-small font-semibold text-ink focus:translate-y-0"
        >
          Zum Inhalt springen
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <ActionBar />
        <MotionProvider />
        <JsonLd data={autoDealerJsonLd()} />
      </body>
    </html>
  );
}
