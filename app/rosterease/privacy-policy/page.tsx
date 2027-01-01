import { LegalPage } from "@/components/legal-page";
import { rosterEasePrivacyPolicy } from "@/data/legal-rosterease";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({ path: "/rosterease/privacy-policy", title: "RosterEase Privacy Policy", description: "Privacy Policy for the RosterEase nursing roster app by DA Software Systems." });

export default function RosterEasePrivacyPolicyPage() {
  return <LegalPage document={rosterEasePrivacyPolicy} />;
}
