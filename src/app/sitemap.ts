import type { MetadataRoute } from "next";

import archiveContent from "~/contents/archive";

const baseUrl = "https://george-madeley-portfolio.co.uk";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/about",
    "/projects",
    "/projects/archive",
    ...archiveContent.map(({ slug }) => `/projects/archive/${slug}`),
  ].map((path) => ({ url: `${baseUrl}${path}` }));
}
