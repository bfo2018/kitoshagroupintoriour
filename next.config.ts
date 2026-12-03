import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  transpilePackages: ["next-sanity"],
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
