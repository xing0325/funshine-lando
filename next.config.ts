import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/funshine-lando",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
