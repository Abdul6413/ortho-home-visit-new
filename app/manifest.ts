import type { MetadataRoute } from "next";
import { displayName } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${displayName()} — Fibre Cast & Ortho Home Services, Delhi NCR`,
    short_name: displayName(),
    description: "Fibre cast plaster and physiotherapy at home across Delhi NCR.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f7b76",
    icons: [
      { src: "/images/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
