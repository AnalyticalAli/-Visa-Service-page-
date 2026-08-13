import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow opening the dev app via LAN IP (e.g. http://192.168.2.9:3000)
  // without blocking HMR / static assets (Next.js cross-origin dev protection).
  allowedDevOrigins: [
    "192.168.2.9",
    "127.0.0.1",
    "localhost",
  ],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "flagcdn.com",
      },
    ],
  },
};

export default nextConfig;
