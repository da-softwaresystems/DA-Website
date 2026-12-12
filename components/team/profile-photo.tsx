import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { Profile } from "@/data/team";

// Checked at build time: these pages are prerendered, so adding a photo needs a rebuild.
function hasPhoto(photo: string) {
  return existsSync(join(process.cwd(), "public", "images", "team", photo.replace("/images/team/", "")));
}

function initials(name: string) {
  return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}

export function ProfilePhoto({ profile, sizes, className = "" }: Readonly<{ profile: Profile; sizes: string; className?: string }>) {
  return <div className={`relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-brand to-brand-deep ${className}`}>
    {hasPhoto(profile.photo)
      ? <Image src={profile.photo} alt={`Portrait of ${profile.name}, ${profile.role}`} fill sizes={sizes} className="object-cover object-top" />
      : <span aria-hidden="true" data-photo-pending={profile.photo} className="absolute inset-0 flex items-center justify-center text-5xl font-bold tracking-wide text-white/90">{initials(profile.name)}</span>}
  </div>;
}
