import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects() {
    return [
      { source: "/programs", destination: "/creditsaar-credit-score-course", permanent: true },
      { source: "/get-app", destination: "/creditsaar-credit-score-course", permanent: true },
      // The enrolment page is retired for now, so keep this one temporary.
      { source: "/enroll", destination: "/creditsaar-credit-score-course", permanent: false },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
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
