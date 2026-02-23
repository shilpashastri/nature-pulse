import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Mapbox GL JS is loaded client-side only via dynamic() — no special config needed
  turbopack: {},
};

export default nextConfig;
