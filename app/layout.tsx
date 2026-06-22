import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://woodcoffeebrunch.pt";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Wood Coffee Brunch — Café de Especialidade & Brunch | Telheiras, Lisboa",
    template: "%s · Wood Coffee Brunch",
  },
  description:
    "Café de especialidade e brunch artesanal no coração de Telheiras, Lisboa. Ovos Wood, bagels, panquecas, açaí e muito mais, num espaço caloroso em madeira. Reserve a sua mesa.",
  keywords: [
    "brunch Lisboa",
    "brunch Telheiras",
    "café de especialidade Lisboa",
    "Wood Coffee Brunch",
    "pequeno-almoço Lisboa",
    "panquecas",
    "açaí",
    "bagel de salmão",
  ],
  authors: [{ name: "Wood Coffee Brunch" }],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: siteUrl,
    siteName: "Wood Coffee Brunch",
    title: "Wood Coffee Brunch — Café de Especialidade & Brunch | Telheiras",
    description:
      "Brunch artesanal e café de especialidade num refúgio caloroso em Telheiras, Lisboa.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wood Coffee Brunch — Telheiras, Lisboa",
    description:
      "Café de especialidade e brunch artesanal num espaço caloroso em madeira.",
  },
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%231A1A1A'/><text x='50' y='68' font-size='58' font-family='Georgia,serif' fill='%23FDFBF7' text-anchor='middle'>W</text><circle cx='72' cy='30' r='7' fill='%23BD6A43'/></svg>",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#FDFBF7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-PT" className={`${playfair.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
