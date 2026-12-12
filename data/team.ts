// Public team profiles, shown on /team and (founders only) on the home page.
//
// Photos: save the file at the configured `photo` path under `public/` and
// rebuild. Until the file exists the profile shows the person's initials, so a
// missing photo never renders as a broken image. Portrait, 4:5, at least
// 800 x 1000 px, face in the upper half.
//
// Only add people, designations, and bios that have been verified.

export type Profile = {
  name: string;
  role: string;
  photo: string;
  bio?: string;
};

export const teamContent = {
  eyebrow: "Our Team",
  title: "The people behind DA Software Systems.",
  description: "Meet the people who lead our software products and client engineering work from Pune, India.",
  metaDescription: "Meet the founders and leadership of DA Software Systems, a software product and engineering company based in Pune, India.",
  foundersTitle: "Meet the Founders",
  membersTitle: "Leadership and Team",
} as const;

export const founders: readonly Profile[] = [
  { name: "Amit Sonwalkar", role: "Founder and Managing Director", photo: "/images/team/amit-sonwalkar.jpg" },
  { name: "Yachna Jacob", role: "Co-Founder and Director", photo: "/images/team/yachna-jacob.jpg" },
];

// The "Leadership and Team" section appears on /team once this has entries.
export const teamMembers: readonly Profile[] = [];
