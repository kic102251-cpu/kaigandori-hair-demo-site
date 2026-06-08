import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  output: "export",
  turbopack: {
    root: rootDir,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
