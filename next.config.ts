import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailwind CSS.
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } } },
  // Fotos de relleno de Unsplash (licencia libre); reemplazar por fotos propias en /public.
  images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] },
};

export default nextConfig;
