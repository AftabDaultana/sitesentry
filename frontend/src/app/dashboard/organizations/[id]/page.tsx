"use client";

import { useParams } from "next/navigation";
import { OrganizationWorkspaceView } from "@/components/organizations/OrganizationWorkspaceView";

export default function OrganizationWorkspacePage() {
  const params = useParams<{ id: string }>();
  const organizationId = params?.id ?? "";

  if (!organizationId) {
    return (
      <div className="rounded-xl border border-red-500/40 bg-red-950/40 p-6 text-sm text-red-300">
        Invalid organization ID.
      </div>
    );
  }

  return <OrganizationWorkspaceView organizationId={organizationId} />;
}
