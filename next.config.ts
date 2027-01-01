import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  typedRoutes: true,
  /* config options here */
  experimental: {
    typedEnv: true,
  },
  // Configure `pageExtensions` to include markdown and MDX files
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "github.com",
      },
    ],
  },
};

const withMDX = createMDX({
  // Handle both .md and .mdx files
  extension: /\.(md|mdx)$/,
  options: {
    remarkPlugins: ["remark-gfm", "remark-math"],
    // Browsers draw MathML themselves, so KaTeX's stylesheet is not needed
    rehypePlugins: [["rehype-katex", { output: "mathml" }]],
  },
});

// Merge MDX config with Next.js config
export default withMDX(nextConfig);
