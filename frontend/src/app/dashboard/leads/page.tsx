import React, { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { LeadsView } from "@/components/leads/LeadsView";

function LeadsFallback() {
  return (
    <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-10 flex items-center justify-center text-zinc-400 text-sm gap-2">
      <Loader2 className="w-4 h-4 animate-spin" />
      Loading leads...
    </div>
  );
}

export default function LeadsPage() {
  return (
    <Suspense fallback={<LeadsFallback />}>
      <LeadsView />
    </Suspense>
  );
}
