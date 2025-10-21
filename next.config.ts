// next.config.ts
import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// Enable .md / .mdx pages
const withMDX = createMDX({
  extension: /\.mdx?$/,
});

// Start Velite when Next runs (dev/build)
const isDev = process.argv.includes("dev");
const isBuild = process.argv.includes("build");

if (!process.env.VELITE_STARTED && (isDev || isBuild)) {
  process.env.VELITE_STARTED = "1";
  import("velite").then((m) => m.build({ watch: isDev, clean: !isDev }));
}

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
};

export default withMDX(nextConfig);
