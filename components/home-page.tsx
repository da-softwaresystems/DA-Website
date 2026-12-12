import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { About } from "@/components/sections/about";
import { ContactSection } from "@/components/contact/contact-section";
import { Features } from "@/components/sections/features";
import { Hero } from "@/components/sections/hero";
import { ProcessSection } from "@/components/process/process-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { homeContent, siteConfig } from "@/data/site";
import { founders } from "@/data/team";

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
  const { team } = homeContent;
  return <>
    <SiteHeader />
    <main>
      <Hero yearsOfExperience={yearsSince(siteConfig.founded)} />
      <About />
      <Features />
      <ProcessSection />
      <section id="team" className="scroll-mt-18 bg-ink">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-bold tracking-[0.14em] text-sky-300 uppercase">{team.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{team.title}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">{team.description}</p>
            <Link href="/team" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-ink transition hover:bg-sky-100">
              Meet the founders
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-4">
            {founders.map(({ name, role }) => <li key={name} className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <h3 className="text-lg font-bold text-white">{name}</h3>
              <p className="mt-1 text-sm text-slate-300">{role}</p>
            </li>)}
          </ul>
        </div>
      </section>
      <ContactSection />
    </main>
    <SiteFooter />
  </>;
}
