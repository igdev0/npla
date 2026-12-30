import type { NextConfig } from "next";

const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN??"";
const rootOrigin = rootDomain.split(":")[0];
const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: [rootOrigin, `*.${rootOrigin}`],
  crossOrigin: "use-credentials",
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
