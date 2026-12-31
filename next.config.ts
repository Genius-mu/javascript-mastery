import type { NextConfig } from "next";

// "npm run build:static" makes plain files in dist/ for hosts with no Node
// server, such as a Pxxl static site. "npm run build" is unchanged.
const isStatic = process.env.npm_lifecycle_event === "build:static";

const nextConfig: NextConfig = isStatic
  ? { output: "export", distDir: "dist", trailingSlash: true }
  : {
      async redirects() {
        // The old sign-in page asked for a password it never used.
        return [{ source: "/login", destination: "/start", permanent: true }];
      }
    };

export default nextConfig;
