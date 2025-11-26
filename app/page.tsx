import { Hero } from "@/components/Hero";
import { ProblemSolution } from "@/components/ProblemSolution";
import { FeaturesGrid } from "@/components/FeaturesGrid";
import { CodePreview } from "@/components/CodePreview";
import { ComparisonTable } from "@/components/ComparisonTable";
import { Roadmap } from "@/components/Roadmap";
import { CTA } from "@/components/CTA";
import { Stats } from "@/components/Stats";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden">
      <div aria-hidden="true" className="gradient-bg" />
      <Hero />
      <ProblemSolution />
      <FeaturesGrid />
      <CodePreview />
      <ComparisonTable />
      <Roadmap />
      <CTA />
      <Stats />
      <Footer />
    </main>
  );
}
