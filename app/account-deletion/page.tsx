import { LegalPage } from "@/components/legal-page";
import { accountDeletion } from "@/data/legal";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({ path: "/account-deletion", title: "Account Deletion", description: "Request deletion of your Study Library Manager account and associated data." });

export default function AccountDeletionPage() {
  return <LegalPage document={accountDeletion} />;
}
