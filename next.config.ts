import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The legacy site served these pages as .html files, and those URLs are what
  // the Play Console listing points at. Keep them working permanently.
  async redirects() {
    return [
      { source: "/privacy-policy.html", destination: "/privacy-policy", permanent: true },
      { source: "/account-deletion.html", destination: "/account-deletion", permanent: true },
      // The team page was folded into the home page's About section.
      { source: "/team", destination: "/#about", permanent: true },
    ];
  },
};

export default nextConfig;
