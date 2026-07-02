import { BlogPreview } from "@/components/sections/blog-preview";
import { DiagnosticCta } from "@/components/sections/diagnostic-cta";
import { Differentials } from "@/components/sections/differentials";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Problem } from "@/components/sections/problem";
import { SocialProof } from "@/components/sections/social-proof";
import { SolutionsGrid } from "@/components/sections/solutions-grid";
import { SystemPulse } from "@/components/sections/system-pulse";
import { TrustBar } from "@/components/sections/trust-bar";

export default function Home() {
  return (
    <>
      <SystemPulse />
      <Hero />
      <TrustBar />
      <Problem />
      <HowItWorks />
      <SolutionsGrid />
      <DiagnosticCta />
      <Differentials />
      <SocialProof />
      <BlogPreview />
      <FinalCta />
    </>
  );
}
