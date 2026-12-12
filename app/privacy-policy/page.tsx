import { LegalPage } from "@/components/legal-page";
import { privacyPolicy } from "@/data/legal";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({ path: "/privacy-policy", title: "Privacy Policy", description: "Privacy Policy for the Study Library Manager application by DA Software Systems." });

export default function PrivacyPolicyPage() {
  return <LegalPage document={privacyPolicy} />;
}
