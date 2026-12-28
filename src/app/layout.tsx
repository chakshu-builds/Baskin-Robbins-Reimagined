import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import "./globals.css";

/**
 * Self-hosted font configuration (Fontsource / Google Fonts OFL WOFF2):
 * - Fredoka (variable 300-700): global display headings
 * - DM Sans (variable 100-1000): body copy, navigation, UI controls
 * - Caveat (variable 400-700): sparing editorial handwritten accent
 * - Lilita One (400): heavy rounded hero display headline
 * - Fraunces (variable 100-900, normal & italic): editorial serif for Hero product title
 */
const fredoka = localFont({
  src: "./fonts/fredoka-latin-wght-normal.woff2",
  weight: "300 700",
  style: "normal",
  variable: "--font-fredoka",
  display: "swap",
  preload: false,
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  style: "normal",
  variable: "--font-dm-sans",
  display: "swap",
});

const caveat = localFont({
  src: "./fonts/caveat-latin-wght-normal.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-caveat",
  display: "swap",
  preload: false,
});

const lilitaOne = localFont({
  src: "./fonts/lilita-one-latin-400-normal.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-lilita",
  display: "swap",
});

const fraunces = localFont({
  src: [
    {
      path: "./fonts/fraunces-latin-wght-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/fraunces-latin-wght-italic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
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
