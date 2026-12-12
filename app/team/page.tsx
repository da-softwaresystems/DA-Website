import { TeamPage } from "@/components/team/team-page";
import { teamContent } from "@/data/team";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({ path: "/team", title: "Our Team", description: teamContent.metaDescription });

export default function Team() {
  return <TeamPage />;
}
