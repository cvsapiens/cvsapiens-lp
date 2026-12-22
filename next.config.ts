import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.figma.com",
        pathname: "/api/mcp/asset/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/blog/job-requirements-match.jpg",
        destination: "/blog/tailored-resume-jacket.jpg",
        permanent: true,
      },
      {
        source: "/blog/resume-reading-order.jpg",
        destination: "/blog/pdf-text-extraction.jpg",
        permanent: true,
      },
      {
        source: "/blog/remote-work-hours.jpg",
        destination: "/blog/rio-new-york-work-hours.jpg",
        permanent: true,
      },
      {
        source: "/blog/nursing-credentials.jpg",
        destination: "/blog/nursing-license-placement.jpg",
        permanent: true,
      },
      {
        source: "/blog/support-and-onboarding.jpg",
        destination: "/blog/customer-support-vs-onboarding.jpg",
        permanent: true,
      },
      {
        source: "/blog/test-coverage.jpg",
        destination: "/blog/automated-test-coverage.jpg",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/video/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
          { key: "Accept-Ranges", value: "bytes" },
        ],
      },
    ];
  },
};

export default nextConfig;
