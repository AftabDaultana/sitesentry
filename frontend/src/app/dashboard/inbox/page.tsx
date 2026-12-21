import { InboxView } from "@/components/outreach/InboxView";

export const metadata = {
  title: "Outreach Inbox | SiteSentry",
  description: "Review inbound lead replies and sync your IMAP inbox.",
};

export default function InboxPage() {
  return (
    <main className="p-6 max-w-7xl mx-auto">
      <InboxView />
    </main>
  );
}
