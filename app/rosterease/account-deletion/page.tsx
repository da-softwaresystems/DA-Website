import { LegalPage } from "@/components/legal-page";
import { rosterEaseAccountDeletion } from "@/data/legal-rosterease";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({ path: "/rosterease/account-deletion", title: "RosterEase Account Deletion", description: "Request deletion of your RosterEase account and personal information." });

export default function RosterEaseAccountDeletionPage() {
  return <LegalPage document={rosterEaseAccountDeletion} />;
}
