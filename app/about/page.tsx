import type { Metadata } from "next";
import RevealText from "@/components/RevealText";
import CaseStudyStats from "@/components/CaseStudyStats";
import ClientMarquee from "@/components/ClientMarquee";
import { getSiteStats, getClients } from "@/lib/wordpress";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "About",
  description:
    "Twinka Singhal is a senior SEO specialist with 10+ years of experience helping brands scale organic traffic, rankings, local visibility, and AI search citations.",
};

export default async function AboutPage() {
  const [siteStats, clients] = await Promise.all([getSiteStats(), getClients()]);

  return (
    <>
      <section className="px-6 pb-20 pt-40 md:px-10">
        <div className="mx-auto max-w-site">
          <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
            About Twinka Singhal
          </span>
          <RevealText
            as="h1"
            lines={["Data-driven SEO strategy", "engineered for growth."]}
            className="font-display text-display-lg text-balance"
          />
          <p className="mt-10 max-w-2xl text-lg text-ink/70 leading-relaxed">
            I&apos;m Twinka Singhal, a senior SEO and organic growth specialist with 10+ years of experience scaling clients across India, the USA, the UK, Canada, Australia, Dubai and the GCC. I partner with growth-oriented teams to deliver measurable organic search results: compounding non-brand traffic, Page 1 rankings, Local 3-Pack dominance, and AI search citations.
          </p>
        </div>
      </section>

      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-site">
          <CaseStudyStats stats={siteStats} />
        </div>
      </section>

      <section className="border-y border-ink/10 py-16">
        <div className="mx-auto max-w-site px-6 md:px-10 mb-8">
          <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-ink/45 text-center">
            BUSINESSES I HAVE WORKED WITH
          </span>
        </div>
        <ClientMarquee clients={clients} />
      </section>

      <section className="px-6 py-28 md:px-10">
        <div className="mx-auto max-w-site grid grid-cols-1 gap-16 md:grid-cols-2">
          <div>
            <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-ink/50">
              SEO Philosophy
            </span>
            <h2 className="font-display text-display-sm text-balance">
              Audits before execution. Clean attribution. Compounding organic ROI.
            </h2>
          </div>
          <div className="space-y-4 text-ink/70 leading-relaxed">
            <p>
              Every engagement begins with an extensive technical SEO audit, search-intent mapping, and competitor benchmarking. Whether resolving crawl bottlenecks for enterprise SaaS, building BOFU topic clusters, or winning Local 3-Pack rankings across multi-location clinics, I treat organic search as an accountable revenue channel.
            </p>
            <p>
              You always know which pages are gaining visibility, which keywords are driving qualified pipeline, and how AI search citations are growing through transparent weekly reporting.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
