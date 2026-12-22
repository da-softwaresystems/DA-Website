import { About } from "@/components/sections/about";
import { ContactSection } from "@/components/contact/contact-section";
import { Features } from "@/components/sections/features";
import { Hero } from "@/components/sections/hero";
import { ProcessSection } from "@/components/process/process-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/data/site";

// Completed years only, worked out on the server so the client never disagrees with the prerendered HTML.
function yearsSince(date: string) {
  const start = new Date(date);
  const now = new Date();
  const years = now.getFullYear() - start.getFullYear();
  const anniversary = new Date(start);
  anniversary.setFullYear(now.getFullYear());
  return now < anniversary ? years - 1 : years;
}

export function HomePage() {
  return <>
    <SiteHeader />
    <main>
      <Hero yearsOfExperience={yearsSince(siteConfig.founded)} />
      <About />
      <Features />
      <ProcessSection />
      <ContactSection />
    </main>
    <SiteFooter />
  </>;
}
