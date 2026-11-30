"use client";

import { ReactNode } from "react";
import { MouseGradient } from "@/components/ui/MouseGradient";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] flex items-center justify-center">
      <MouseGradient />

      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-200 h-75 md:h-100 bg-purple-600/30 blur-[100px] md:blur-[120px] rounded-full z-0" />

      <div className="relative z-10 w-full max-w-md p-4 sm:p-6 md:p-8">
        {children}
      </div>
    </div>
  );
}
