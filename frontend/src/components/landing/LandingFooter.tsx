"use client";

import { BrandLogo } from "@/components/ui/BrandLogo";

export function LandingFooter() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#0a0a0a]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <BrandLogo href="/" size="md" />
        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} SiteSentry. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
