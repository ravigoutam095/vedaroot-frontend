import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import AppProviders from "@/components/AppProviders";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vedaroot.com"),
  title: "VedaRoot — Nature for a Healthier You | Pure Botanical Herbal Powders",
  description:
    "Discover single-origin, traditionally shade-dried Ayurvedic botanical powders: Moringa, Tulsi, Amla, and Neem. Honoring ancient herbal wisdom with uncompromising purity.",
  keywords: [
    "VedaRoot",
    "herbal powder",
    "Moringa powder",
    "Tulsi leaf powder",
    "Amla powder",
    "Neem leaf powder",
    "Ayurvedic botanicals",
    "single-origin herbs",
  ],
  authors: [{ name: "VedaRoot Botanicals" }],
  openGraph: {
    title: "VedaRoot — Nature for a Healthier You",
    description:
      "Pure single-origin herbal powders, harvested in harmony with ancient earth wisdom.",
    siteName: "VedaRoot",
    type: "website",
  },
  icons: {
    icon: "/icon.ico",
    shortcut: "/icon.ico",
    apple: "/icon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#F7F4EB] text-[#1C221E] selection:bg-[#214B35] selection:text-[#F7F4EB]">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
