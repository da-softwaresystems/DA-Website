import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ["", "/products", "/privacy-policy", "/account-deletion", "/rosterease/privacy-policy", "/rosterease/account-deletion"].map((path) => ({ url: `${siteConfig.url}${path}`, lastModified, changeFrequency: "yearly", priority: path === "" ? 1 : 0.5 }));
}
