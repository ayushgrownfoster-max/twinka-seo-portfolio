import type { Metadata } from "next";
import RevealText from "@/components/RevealText";
import CaseStudyGrid from "@/components/CaseStudyGrid";
import { getCaseStudies } from "@/lib/wordpress";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "SEO Case Studies | Twinka Singhal",
  description:
    "Verified SEO case studies across technical SEO, local 3-pack rankings, content clusters, and AI search visibility (AEO/GEO).",
};

export default async function WorkPage() {
  const caseStudies = await getCaseStudies();

  return (
    <section className="px-6 pb-28 pt-40 md:px-10">
      <div className="mx-auto max-w-site">
        <RevealText
          as="h1"
          lines={["SEO work that", "made an impact."]}
          className="font-display text-display-lg text-balance"
        />
        <p className="mt-8 max-w-lg text-lg text-ink/60">
          Every project below represents verified organic traffic growth, Page 1 rankings, and compounding search visibility built for ambitious brands.
        </p>

        <div className="mt-16">
          <CaseStudyGrid caseStudies={caseStudies} filterBy="services" />
        </div>
      </div>
    </section>
  );
}
