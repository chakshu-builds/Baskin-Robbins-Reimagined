import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Baskin Robbins — Reimagined",
    short_name: "BR",
    description:
      "Explore signature flavours, discover your favourites and build your own dessert in this interactive, unofficial Baskin Robbins redesign.",
    start_url: "/",
    display: "browser",
    background_color: "#FFF8EB",
    theme_color: "#07142B",
    icons: [
      {
        src: "/icons/favicon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/favicon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
