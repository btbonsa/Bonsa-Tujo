import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.2", "192.168.1.4", "127.0.0.1"],
  /* config options here */
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dzqma6sfk/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/jdlwtfgh/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/bonzqsnp/**",
      },
    ],
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
