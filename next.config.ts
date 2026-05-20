import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "en.numista.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
