import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* @ts-ignore - experimental options for dev origins */
  allowedDevOrigins: ['192.168.1.23'],
};

export default nextConfig;
