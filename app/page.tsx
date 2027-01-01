import { HomePage } from "@/components/home-page";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({ path: "/", description: siteConfig.description });

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}${siteConfig.shareLogo.src}`,
  description: siteConfig.description,
  foundingDate: siteConfig.founded.slice(0, 4),
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phone,
  address: { "@type": "PostalAddress", streetAddress: "304, Ganesh Nagar, Wadgaonsheri, Viman Nagar", addressLocality: "Pune", postalCode: "411014", addressRegion: "Maharashtra", addressCountry: "IN" },
};

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }} />
    <HomePage />
  </>;
}
