import type { NextConfig } from "next";

const devHost = process.env.DEV_ORIGIN_HOST ?? process.env.NEXT_PUBLIC_API_URL;

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  allowedDevOrigins: devHost ? [devHost] : [],
};

export default nextConfig;
