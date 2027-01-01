import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // devIndicators: false
  images: {
    remotePatterns: [
      { hostname: "img.lazcdn.com" },
      { hostname: "img.drz.lazcdn.com" },
      { hostname: "localhost" },
      { hostname: "api-67.onrender.com" },
    ],
    unoptimized: true,
  },
};

export default nextConfig;
