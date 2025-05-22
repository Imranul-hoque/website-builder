import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "images.unsplash.com",
        protocol : "https"
      },
      {
        hostname: "5y4os50v6g.ufs.sh",
        protocol : "https"
      }
    ],
  },
};

export default nextConfig;
