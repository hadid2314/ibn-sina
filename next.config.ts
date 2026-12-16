import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  /* Retired pages send readers to the place that replaced them. */
  async redirects() {
    return [
      { source: "/curiosity", destination: "/patient-log", permanent: false },
      { source: "/atlas", destination: "/systems", permanent: false },
      { source: "/renal", destination: "/systems/kidney", permanent: false },
      { source: "/heart-failure", destination: "/topics/heart-failure", permanent: false },
      { source: "/gastro", destination: "/systems/gi", permanent: false },
    ];
  },
  partialPrefetching: true,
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
