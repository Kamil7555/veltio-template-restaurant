import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import { restaurant } from "@/data/restaurant";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Šablona webu pro restauraci – Bistro U Zvonu | Veltio",
    template: "%s | Šablona webu pro restauraci od Veltia",
  },
  description: restaurant.seo.description,
  keywords: restaurant.seo.keywords,
  openGraph: {
    title: "Šablona webu pro restauraci – Bistro U Zvonu | Veltio",
    description: restaurant.seo.description,
    url: restaurant.siteUrl,
    siteName: restaurant.name,
    locale: "cs_CZ",
    type: "website",
  },
  metadataBase: new URL(restaurant.siteUrl),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      className={`${playfair.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="pt-14 sm:pt-10 min-h-[100dvh] flex flex-col">
        <aside aria-label="Webová šablona Veltio" className="fixed inset-x-0 top-0 z-30 flex h-14 shrink-0 items-center justify-center gap-3 bg-zinc-950 px-3 font-sans text-xs leading-tight text-white sm:h-10 sm:gap-5 sm:text-sm">
          <span>Ukázka webu pro restauraci od Veltia</span>
          <a href="https://www.veltio.cz/kontakt?sablona=restaurace" className="shrink-0 font-semibold text-white underline underline-offset-4">
            Chci podobný web
          </a>
        </aside>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
