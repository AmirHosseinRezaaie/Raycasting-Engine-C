import type { NextConfig } from "next";

const repositoryBasePath = process.env.GITHUB_ACTIONS === "true" ? "/Raycasting-Engine-C" : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: repositoryBasePath,
  env: { NEXT_PUBLIC_BASE_PATH: repositoryBasePath },
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
