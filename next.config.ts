import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ['http://192.168.100.3:3000'],
  agentRules: false,
  experimental: {
    agentUpgrade: false
  }
};

export default nextConfig;
