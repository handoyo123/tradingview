import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  // Optimize for WSL native filesystem
  outputFileTracingRoot: process.cwd(),
  experimental: {
    optimizePackageImports: ['next-auth'],
  },
};

export default nextConfig;
