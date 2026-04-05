import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "fiaz.com.pk" },
      { protocol: "https", hostname: "www.automationcontrols.com.pk" },
    ],
  },
};

export default nextConfig;
