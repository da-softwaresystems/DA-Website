import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProfilePhoto } from "@/components/team/profile-photo";
import { founders, teamContent, teamMembers } from "@/data/team";

export function TeamPage() {
  return <>
    <SiteHeader />
    <main className="bg-white">
      <section aria-labelledby="team-title" className="bg-gradient-to-b from-mist via-white to-white pt-20 pb-16 sm:pt-28">
        <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-brand uppercase">{teamContent.eyebrow}</span>
          <h1 id="team-title" className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">{teamContent.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">{teamContent.description}</p>
        </div>
      </section>

      <section aria-labelledby="founders-title" className="bg-ink py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <h2 id="founders-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{teamContent.foundersTitle}</h2>
          <ul className="mt-12 grid gap-6 lg:grid-cols-2">
            {founders.map((founder) => <li key={founder.name} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-xl shadow-black/20 sm:flex-row">
              <ProfilePhoto profile={founder} sizes="(min-width: 640px) 240px, 100vw" className="w-full shrink-0 sm:w-60" />
              <div className="flex flex-col justify-center p-7 sm:p-8">
                <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{founder.name}</h3>
                <p className="mt-2 font-semibold text-brand">{founder.role}</p>
                {founder.bio && <p className="mt-4 text-sm leading-6 text-slate-600">{founder.bio}</p>}
              </div>
            </li>)}
          </ul>
        </div>
      </section>

      {teamMembers.length > 0 && <section aria-labelledby="members-title" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <h2 id="members-title" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{teamContent.membersTitle}</h2>
          <ul className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {teamMembers.map((member) => <li key={member.name} className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              <ProfilePhoto profile={member} sizes="(min-width: 1024px) 270px, (min-width: 768px) 33vw, 50vw" />
              <div className="p-5">
                <h3 className="font-bold text-slate-900">{member.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{member.role}</p>
                {member.bio && <p className="mt-3 text-sm leading-6 text-slate-600">{member.bio}</p>}
              </div>
            </li>)}
          </ul>
        </div>
      </section>}

      <section aria-labelledby="team-cta-title" className="bg-mist py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <h2 id="team-cta-title" className="max-w-xl text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Have a project in mind? Talk to us.</h2>
          <Link href="/#contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white transition hover:bg-brand-deep focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none">
            Start a conversation
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
