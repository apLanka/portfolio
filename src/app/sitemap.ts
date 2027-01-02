import type { MetadataRoute } from "next"

import { profile, projects } from "@/data/portfolio"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.url },
    ...projects.map((p) => ({ url: `${profile.url}/work/${p.slug}` })),
  ]
}
