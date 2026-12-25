import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // CV joint aux candidatures (4 Mo au plus) : la limite par défaut des Server Actions est 1 Mo.
    serverActions: { bodySizeLimit: "4.5mb" },
  },
};

export default nextConfig;
