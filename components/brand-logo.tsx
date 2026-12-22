import Image from "next/image";
import { siteConfig } from "@/data/site";

// The logo image with the tagline beside it, used in the site and legal page headers.
export function BrandLogo({ className = "h-12" }: Readonly<{ className?: string }>) {
  const { logo, tagline } = siteConfig;
  return <span className="flex items-center gap-3">
    <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className={`${className} w-auto`} priority />
    <span className="hidden max-w-[10rem] border-l border-slate-200 pl-3 text-[11px] font-semibold uppercase leading-snug tracking-[0.12em] text-ink/80 sm:block">{tagline}</span>
  </span>;
}
