import { siteConfig } from "@/data/site";

export function SiteFooter() {
  return <footer className="bg-slate-950"><div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-8"><p>Copyright {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p><div className="flex gap-5">{siteConfig.footerLinks.map(link => <a key={link.href} href={link.href} className="hover:text-white">{link.label}</a>)}</div></div></footer>;
}
