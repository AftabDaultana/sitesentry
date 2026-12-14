import { AuditDetailView } from "@/components/audits/AuditDetailView";

interface AuditDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function AuditDetailPage({
  params,
}: AuditDetailPageProps) {
  const { id } = await params;

  return <AuditDetailView listingId={id} />;
}
