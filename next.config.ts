import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  async redirects() {
    return ["/kWh", "/min", "/product/tier-3/N6VH5GURF35MVUJ44I4XQ3GB"].map(source => ({
      source, destination: "/pricing", permanent: true,
    }));
  },
  /* Cloudflare Workers Builds runs the OpenNext adapter; static export is preview-only. */
};

export default nextConfig;

initOpenNextCloudflareForDev();
