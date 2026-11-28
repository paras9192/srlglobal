import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export: Hostinger web hosting only serves PHP/HTML, no Node server.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
