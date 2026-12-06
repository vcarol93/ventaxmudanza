import type { Metadata } from "next";
import "./globals.css";

import {
  Figtree,
  Bricolage_Grotesque,
  Permanent_Marker,
} from "next/font/google";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const permanent = Permanent_Marker({
  variable: "--font-permanent",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://sevendexmudanza.vercel.app",
  ),

  title: {
    default:
      "Se vende por mudanza | Muebles, electrodomésticos y artículos usados en CABA",
    template: "%s | Se vende por mudanza",
  },

  description: "Encontrá muebles, electrodomésticos y artículos para el hogar.",

  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Se vende por mudanza",
    title:
      "Se vende por mudanza | Muebles, electrodomésticos y artículos usados",
    description: "Muebles y artículos en venta por mudanza.",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Se vende por mudanza | Muebles, electrodomésticos y artículos usados",
    description:
      "Encontrá muebles y artículos en venta por mudanza. Consultá por WhatsApp.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${figtree.variable} ${bricolage.variable} ${permanent.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
