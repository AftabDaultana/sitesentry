import React, { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { AuditsView } from "@/components/audits/AuditsView";

export default function AuditsPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-[#0d0d0d] border border-zinc-700 rounded-xl p-10 flex items-center justify-center text-zinc-400 text-sm gap-2">
          <Loader2 className="w-4 h-4 animate-spin" />
          Loading audits...
        </div>
      }
    >
      <AuditsView />
    </Suspense>
  );
}
