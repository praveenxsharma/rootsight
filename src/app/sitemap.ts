import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/content";
import { groups, footerResources, teamLinks } from "@/data/marketing";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/walkthroughs", ...groups.flatMap(group => group.links.map(link => link.href)), ...teamLinks.map(link => link.href), ...footerResources.map(link => link.href)].map(path => ({
    url: SITE_CONFIG.url + path,
    changeFrequency: "weekly",
    priority: path ? 0.8 : 1,
  }));
}
