import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Portraits placeholder — à remplacer par tes vraies photos clients (ex: dans /public).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
    ],
  },
};

export default nextConfig;
