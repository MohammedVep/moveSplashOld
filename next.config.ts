import type { NextConfig } from "next";
import path from "node:path";

const marketingSlugs = [
  "messaging",
  "videochat",
  "screenshare",
  "stories",
  "friends",
  "genz",
  "help",
  "privacy",
  "terms",
  "about",
  "cookies",
  "signup",
];

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  async rewrites() {
    const marketingRewrites = marketingSlugs.map((slug) => ({
      source: `/${slug}`,
      destination: "/",
    }));

    return [
      {
        source: "/login",
        destination: "/",
      },
      {
        source: "/login/:path*",
        destination: "/",
      },
      {
        source: "/Login",
        destination: "/",
      },
      {
        source: "/Login/:path*",
        destination: "/",
      },
      ...marketingRewrites,
    ];
  },
};

export default nextConfig;
