import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/calculator-pro",
        destination: "/apps/calculator-pro",
        permanent: true,
      },
      {
        source: "/apps/india-government-jobs-alert",
        destination: "/apps/india-govt-jobs-alerts",
        permanent: true,
      },
      {
        source: "/apps/india-government-jobs-alert/privacy-policy",
        destination: "/apps/india-govt-jobs-alerts/privacy-policy",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
