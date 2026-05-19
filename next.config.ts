import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // WebP only — avoids AVIF over-compression on photos; still fast
    formats: ["image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3840],
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512, 640, 750, 828, 1080, 1200, 1536, 1920, 2048],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
