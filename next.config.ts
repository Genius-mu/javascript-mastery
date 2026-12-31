import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The old sign-in page asked for a password it never used.
    return [{ source: "/login", destination: "/start", permanent: true }];
  }
};

export default nextConfig;
