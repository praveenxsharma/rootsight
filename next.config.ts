import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/products/gandiv", destination: "/products/financial-intelligence", permanent: true },
      { source: "/workflows/gandiv.mmd", destination: "/workflows/financial-intelligence.mmd", permanent: true },
      { source: "/live-lab", has: [{ type: "query", key: "mode", value: "gandiv" }],
        destination: "/live-lab?mode=financial-intelligence", permanent: true },
      { source: "/contact", has: [{ type: "query", key: "service", value: "gandiv" }],
        destination: "/contact?service=financial-intelligence", permanent: true },
      { source: "/contact", has: [{ type: "query", key: "enquiry", value: "gandiv" }],
        destination: "/contact?enquiry=financial-intelligence", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        { key: "X-DNS-Prefetch-Control", value: "off" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
  poweredByHeader: false,
};

export default nextConfig;
