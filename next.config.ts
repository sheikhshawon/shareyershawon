import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "shareyershawon.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
