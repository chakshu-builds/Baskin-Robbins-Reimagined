import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Always emit metadata synchronously in <head> so non-JS social crawlers
  // (WhatsApp, LinkedIn, Telegram, Discord, Twitter/X, Facebook) read OG tags.
  htmlLimitedBots: /.*/,
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
