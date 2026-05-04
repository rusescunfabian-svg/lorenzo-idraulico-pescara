/** @type {import('next').NextConfig} */
const rawBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const basePath =
  rawBase === "" || rawBase === "/"
    ? ""
    : `/${rawBase.replace(/^\/+|\/+$/g, "")}`;

const nextConfig = {
  output: "export",
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
