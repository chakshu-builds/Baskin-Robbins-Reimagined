import type { Metadata, Viewport } from "next";
import { Fredoka, DM_Sans, Caveat, Lilita_One, Fraunces } from "next/font/google";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import "./globals.css";

/**
 * Typography configuration:
 * - Fredoka (600-700): global display headings
 * - DM Sans (400-700): body copy, navigation, UI controls
 * - Caveat (700): sparing editorial handwritten accent
 * - Lilita One (400): heavy rounded hero display headline matching Desktop.png
 * - Fraunces (600-700, normal & italic): editorial serif for Hero product title
 */
const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-caveat",
  display: "swap",
});

const lilitaOne = Lilita_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-lilita",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

export const metadata: Metadata = {
  ...(rawSiteUrl ? { metadataBase: new URL(rawSiteUrl) } : {}),
  title: "Baskin Robbins — Reimagined",
  description:
    "Explore signature flavours, discover your favourites and build your own dessert in this interactive, unofficial Baskin Robbins redesign.",
  openGraph: {
    title: "Baskin Robbins — Reimagined",
    description:
      "Explore signature flavours, discover your favourites and create your own dessert in this interactive Baskin Robbins redesign.",
    type: "website",
    images: [
      {
        url: "/images/social/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Baskin Robbins — Reimagined",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Baskin Robbins — Reimagined",
    description:
      "Explore signature flavours, discover your favourites and create your own dessert in this interactive Baskin Robbins redesign.",
    images: ["/images/social/opengraph-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07142B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${dmSans.variable} ${caveat.variable} ${lilitaOne.variable} ${fraunces.variable}`}
    >
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
