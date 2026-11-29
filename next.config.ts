import type { NextConfig } from "next";

/** Utility pages kept out of search. */
export const NOINDEX_PATHS = ["/cart", "/checkout/:path*", "/coming-soon"];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/shop", destination: "/shop/kava-root-powder", statusCode: 301 },
      { source: "/products/sample-product", destination: "/shop/kava-root-powder", statusCode: 301 },
      { source: "/b/products/sample-product", destination: "/shop/kava-root-powder", statusCode: 301 },
      { source: "/b/shop", destination: "/shop/kava-root-powder", statusCode: 301 },
      { source: "/b", destination: "/", statusCode: 301 },
      { source: "/b/:path*", destination: "/:path*", statusCode: 301 },
    ];
  },
  async headers() {
    return NOINDEX_PATHS.map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    }));
  },
};

export default nextConfig;
