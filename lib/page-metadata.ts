import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

type PageMetadata = { path: string; title?: string; description: string };

// Next.js replaces `openGraph` and `twitter` wholesale when a page sets them, so
// each page builds the full set here instead of inheriting the home page's title.
export function pageMetadata({ path, title, description }: PageMetadata): Metadata {
  const { name, shareLogo } = siteConfig;
  const shareTitle = title ? `${title} | ${name}` : name;
  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: name,
      locale: "en_IN",
      title: shareTitle,
      description,
      url: path,
      images: [{ url: shareLogo.src, width: shareLogo.width, height: shareLogo.height, alt: shareLogo.alt }],
    },
    twitter: { card: "summary", title: shareTitle, description, images: [shareLogo.src] },
  };
}
