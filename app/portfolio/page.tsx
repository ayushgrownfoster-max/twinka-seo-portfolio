import type { Metadata } from "next";
import RevealText from "@/components/RevealText";
import PortfolioGrid from "./PortfolioGrid";
import { getPortfolioProjects } from "@/lib/wordpress";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "SEO Portfolio",
  description:
    "Explore SEO case studies spanning technical SEO, content & AEO/GEO AI search visibility, and local 3-pack growth.",
};

export default async function PortfolioPage() {
  const projects = await getPortfolioProjects();

  return (
    <section className="px-6 pb-28 pt-40 md:px-10">
      <div className="mx-auto max-w-site">
        <RevealText
          as="h1"
          lines={["SEO built to rank.", "Content made to convert."]}
          className="font-display text-display-lg text-balance"
        />
        <p className="mt-8 max-w-lg text-lg text-ink/60">
          A curated selection of verified SEO campaigns spanning technical site architecture, 
          AI search visibility (AEO/GEO), and local search dominance.
        </p>

        <div className="mt-16">
          <PortfolioGrid projects={projects} />
        </div>
      </div>
    </section>
  );
}
