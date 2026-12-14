import { LeadDetailView } from "@/components/leads/LeadDetailsView";

interface LeadDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function LeadDetailPage({ params }: LeadDetailPageProps) {
  const { id } = await params;

  return <LeadDetailView listingId={id} />;
}
