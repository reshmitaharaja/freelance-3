import type { NextConfig } from "next"
const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "randomuser.me" },
    ],
  },
  compress: true,
  poweredByHeader: false,
}
export default nextConfig
