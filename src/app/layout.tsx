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
  title: restaurant.seo.title,
  description: restaurant.seo.description,
  keywords: restaurant.seo.keywords,
  openGraph: {
    title: restaurant.seo.title,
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
      <body className="min-h-[100dvh] flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
