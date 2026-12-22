import { MouseGradient } from "@/components/ui/MouseGradient";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { LandingHero } from "@/components/landing/LandingHero";
import { LandingValueStrip } from "@/components/landing/LandingValueStrip";
import { LandingPipeline } from "@/components/landing/LandingPipeline";
import { LandingPros } from "@/components/landing/LandingPros";
import { LandingCta } from "@/components/landing/LandingCta";
import { LandingFooter } from "@/components/landing/LandingFooter";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0a0a0a] text-zinc-100">
      <MouseGradient color="rgba(120, 80, 255, 0.1)" />
      <LandingHeader />
      <main className="relative z-10">
        <LandingHero />
        <LandingValueStrip />
        <LandingPipeline />
        <LandingPros />
        <LandingCta />
      </main>
      <LandingFooter />
    </div>
  );
}
