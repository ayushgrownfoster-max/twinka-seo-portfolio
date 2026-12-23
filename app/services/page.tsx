import { getServices } from "@/lib/wordpress";
import ServiceList from "@/components/ServiceList";
import RevealText from "@/components/RevealText";

export const metadata = {
  title: "SEO Services | Twinka Singhal",
  description: "Full-stack SEO services across Technical SEO, On-Page SEO, Local SEO, Content Clusters, Link Building, and AI Search Visibility (AEO & GEO).",
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <main className="flex-1 pt-32 pb-24 md:pt-40 overflow-hidden">
      <div className="mx-auto max-w-site px-6 md:px-10">
        {/* Header */}
        <div className="mb-20 md:mb-32 max-w-3xl">
          <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
            SEO &amp; ORGANIC GROWTH SERVICES
          </span>
          <RevealText
            as="h1"
            lines={["Full-stack SEO", "built to rank & convert"]}
            className="font-display text-5xl md:text-7xl lg:text-8xl text-ink uppercase tracking-tight"
          />
          <p className="mt-8 text-lg text-ink/70">
            Technical SEO, On-Page &amp; Content Clusters, Local SEO, Link Building, and AEO/GEO—engineered for compounding organic traffic and AI search citations.
          </p>
        </div>

        {/* The interactive Service List component */}
        <ServiceList services={services} />
      </div>
    </main>
  );
}