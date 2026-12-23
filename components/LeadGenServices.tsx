"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import SectionHeading from "./SectionHeading";

interface Metric {
  value: string;
  label: string;
}

interface ClientCard {
  tag: string;
  client: string;
  industry: string;
  description: string;
  metrics: Metric[];
}

interface ServiceGroup {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  projectCount: string;
  clients: ClientCard[];
}

const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "seo",
    number: "01",
    title: "SEO, technical search & AI visibility",
    subtitle:
      "Full-stack SEO across Technical SEO, On-Page SEO, Local SEO, Content Clusters, Link Building & AEO/GEO—built for compounding organic traffic and AI citations.",
    projectCount: "18 client projects",
    clients: [
      {
        tag: "TECHNICAL SEO",
        client: "ThoughtSpot",
        industry: "Enterprise AI Analytics",
        description:
          "Site-wide content taxonomy overhaul, Schema.org semantic graphs, and crawl budget optimization for enterprise AI search terms.",
        metrics: [
          { value: "187K+", label: "monthly organic visits" },
          { value: "100%", label: "core schema coverage" },
          { value: "Page 1", label: "target AI clusters" },
        ],
      },
      {
        tag: "AEO & GEO",
        client: "Numeric",
        industry: "B2B SaaS / Accounting",
        description:
          "Answer-first workflow guides, comparison pages, and entity markup engineered for citations in Google AI Overviews, ChatGPT & Perplexity.",
        metrics: [
          { value: "39K+", label: "monthly organic visits" },
          { value: "777+", label: "AI-cited pages won" },
          { value: "BOFU", label: "finance intent focus" },
        ],
      },
      {
        tag: "LOCAL SEO",
        client: "Dr. Ankur Dental Clinic",
        industry: "Healthcare & Dental",
        description:
          "Google Business Profile optimization, 100% NAP citation cleanup, hyper-local service pages, and automated review velocity.",
        metrics: [
          { value: "Top 3", label: "Google Map Pack" },
          { value: "+180%", label: "organic bookings" },
          { value: "100%", label: "NAP citation accuracy" },
        ],
      },
      {
        tag: "LOCAL SEO",
        client: "Carewell Clinics",
        industry: "Multi-Location Healthcare",
        description:
          "Location-by-location technical audits, condition-specific landing pages, and structured medical schema across a 12-clinic network.",
        metrics: [
          { value: "12/12", label: "clinics on Page 1" },
          { value: "+312%", label: "organic bookings" },
          { value: "+58%", label: "review volume growth" },
        ],
      },
      {
        tag: "ON-PAGE SEO",
        client: "Urbanest",
        industry: "Real Estate",
        description:
          "High-intent property search architecture, editorial landing pages, and internal link equity focused on buyer-ready queries.",
        metrics: [
          { value: "+193%", label: "organic growth" },
          { value: "+87%", label: "qualified inquiries" },
          { value: "Page 1", label: "local buyer terms" },
        ],
      },
      {
        tag: "TECHNICAL SEO",
        client: "Aura Living Goods",
        industry: "Home & Lifestyle E-Commerce",
        description:
          "Faceted navigation cleanup, canonicalization, Product/Review schema, and collection-page SEO scaling non-brand store traffic.",
        metrics: [
          { value: "+165%", label: "non-brand clicks" },
          { value: "42%", label: "fewer crawl errors" },
          { value: "94", label: "Core Web Vitals score" },
        ],
      },
      {
        tag: "CONTENT SEO",
        client: "Planora BIM Viewer",
        industry: "Industrial SaaS / 3D Web",
        description:
          "Bottom-of-funnel pillar guides and technical comparison hubs targeting architects and structural engineers evaluating BIM software.",
        metrics: [
          { value: "3.1x", label: "organic impressions" },
          { value: "42", label: "organic demos / mo" },
          { value: "Top 3", label: "niche SaaS keywords" },
        ],
      },
      {
        tag: "TECHNICAL SEO",
        client: "Urban Logistics India",
        industry: "Supply Chain & Freight",
        description:
          "Route-specific landing pages, XML sitemap restructuring, and fast mobile templates capturing inter-city B2B freight searches.",
        metrics: [
          { value: "+140%", label: "organic RFQ traffic" },
          { value: "35", label: "monthly B2B enquiries" },
          { value: "Top 5", label: "corridor search terms" },
        ],
      },
      {
        tag: "CONTENT SEO",
        client: "Stallion Commercial Finance",
        industry: "Financial Services",
        description:
          "E-E-A-T compliant commercial lending guides, author entities, and calculator pages targeting high-intent investors.",
        metrics: [
          { value: "+118%", label: "qualified search traffic" },
          { value: "28", label: "organic loan leads / mo" },
          { value: "4.6x", label: "rich snippet CTR lift" },
        ],
      },
      {
        tag: "ON-PAGE SEO",
        client: "Velvet Couture Dubai",
        industry: "Luxury Fashion & Retail",
        description:
          "Category taxonomy, multilingual hreflang signals, and editorial lookbook optimization for GCC luxury evening wear searches.",
        metrics: [
          { value: "+148%", label: "organic revenue" },
          { value: "62%", label: "non-brand share" },
          { value: "Top 3", label: "Dubai couture terms" },
        ],
      },
      {
        tag: "CONTENT SEO",
        client: "BioGen Organics",
        industry: "D2C FMCG / Skincare",
        description:
          "Ingredient glossary clusters, dermatologist-reviewed blog hubs, and product FAQ schema built for organic discovery.",
        metrics: [
          { value: "+220%", label: "blog-to-cart traffic" },
          { value: "85+", label: "featured snippets" },
          { value: "3.4x", label: "organic order growth" },
        ],
      },
      {
        tag: "LOCAL SEO",
        client: "HealthStream Diagnostics",
        industry: "Healthcare & Diagnostics",
        description:
          "Diagnostic test schema, localized health checkup pages, and GBP category optimization across Delhi NCR centers.",
        metrics: [
          { value: "+190%", label: "local map calls" },
          { value: "320+", label: "organic bookings / mo" },
          { value: "Top 3", label: "lab test pack terms" },
        ],
      },
      {
        tag: "LOCAL SEO",
        client: "Apex Dental Care",
        industry: "Dental & Healthcare",
        description:
          "Hyper-local alignment and whitening service pages, neighborhood citations, and structured review markup within a 5km radius.",
        metrics: [
          { value: "Top 3", label: "local clinic rankings" },
          { value: "65+", label: "organic patients / mo" },
          { value: "+92%", label: "GBP direction clicks" },
        ],
      },
      {
        tag: "LINK BUILDING",
        client: "CloudCraft Tech Solutions",
        industry: "Cloud & Managed IT",
        description:
          "Digital PR, partner mentions, and editorial backlink outreach targeting AWS migration and managed cybersecurity topics.",
        metrics: [
          { value: "+48", label: "high-DR backlinks" },
          { value: "+12", label: "Domain Rating lift" },
          { value: "19", label: "organic SQL enquiries" },
        ],
      },
      {
        tag: "LOCAL SEO",
        client: "Metropolis Workspaces",
        industry: "Commercial Co-Working",
        description:
          "Micro-market office pages, virtual tour schema, and local directory consistency targeting founders searching in Bengaluru.",
        metrics: [
          { value: "+135%", label: "organic tour bookings" },
          { value: "85", label: "monthly desk enquiries" },
          { value: "Page 1", label: "key IT corridor terms" },
        ],
      },
      {
        tag: "AEO & GEO",
        client: "Digicomplish",
        industry: "RPO & Recruitment",
        description:
          "Structured service FAQs, comparison tables, and entity optimization winning brand citations in AI-assisted vendor shortlists.",
        metrics: [
          { value: "+160%", label: "non-brand impressions" },
          { value: "3x", label: "AI search mentions" },
          { value: "18", label: "organic discovery calls" },
        ],
      },
      {
        tag: "LINK BUILDING",
        client: "Netciples",
        industry: "IT & Cloud Solutions",
        description:
          "Competitor link-gap analysis, technical whitepaper outreach, and niche authority placements across North America.",
        metrics: [
          { value: "+62", label: "contextual backlinks" },
          { value: "+95%", label: "organic traffic lift" },
          { value: "31", label: "organic IT leads" },
        ],
      },
      {
        tag: "ON-PAGE SEO",
        client: "Primrose School",
        industry: "Education & Academics",
        description:
          "Parent-intent program pages, structured FAQ markup, and local community signals driving campus tour searches in Rockland, MA.",
        metrics: [
          { value: "Top 3", label: "preschool local terms" },
          { value: "+74%", label: "organic tour requests" },
          { value: "100%", label: "local listing parity" },
        ],
      },
    ],
  },
];

export default function LeadGenServices() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    seo: true, // SEO, technical search & AI visibility expanded by default
  });

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    if (tabId !== "all") {
      setExpandedGroups((prev) => ({
        ...prev,
        [tabId]: true,
      }));
    }
  };

  const expandAll = () => {
    const all: Record<string, boolean> = {};
    SERVICE_GROUPS.forEach((g) => {
      all[g.id] = true;
    });
    setExpandedGroups(all);
  };

  const collapseAll = () => {
    setExpandedGroups({});
  };

  const displayedGroups =
    activeTab === "all"
      ? SERVICE_GROUPS
      : SERVICE_GROUPS.filter((g) => g.id === activeTab);

  return (
    <section id="services" className="px-6 py-28 md:px-10 bg-paper">
      <div className="mx-auto max-w-site">
        {/* Header */}
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="SEO SERVICES"
            lines={["SEO services that", "drive compounding growth"]}
          />
          <p className="mt-6 text-base md:text-lg text-ink/70 leading-relaxed max-w-2xl">
            End-to-end SEO spanning Technical SEO, On-Page SEO, Local SEO, Content Clusters, Link Building, and AI Search Visibility (AEO &amp; GEO)—built to win rankings, citations, and organic revenue. Click to explore verified client results.
          </p>
        </div>

        {/* Platform Tags & Expand Actions */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-6">
          <div className="flex flex-wrap gap-2">
            {["Technical SEO", "On-Page SEO", "Local SEO", "Content SEO", "Link Building", "AEO & GEO"].map((pillar) => (
              <span
                key={pillar}
                className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-mist/70 text-ink/70"
              >
                {pillar}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={expandAll}
              className="text-xs font-semibold text-ink/60 hover:text-ink px-3 py-1.5 rounded-full border border-ink/15 hover:border-ink hover:bg-mist/40 transition-all"
            >
              Expand all +
            </button>
            <button
              onClick={collapseAll}
              className="text-xs font-semibold text-ink/60 hover:text-ink px-3 py-1.5 rounded-full border border-ink/15 hover:border-ink hover:bg-mist/40 transition-all"
            >
              Collapse all −
            </button>
          </div>
        </div>

        {/* Services & Client Project Cards */}
        <div className="mt-12 space-y-6">
          {displayedGroups.map((group) => {
            const isExpanded = !!expandedGroups[group.id];

            return (
              <div
                key={group.id}
                className="relative rounded-3xl border border-ink/10 bg-mist/20 p-6 md:p-8 transition-all hover:border-ink/25 hover:shadow-sm"
              >
                {/* Category Header Strip — Clickable */}
                <div
                  onClick={() => toggleGroup(group.id)}
                  className="cursor-pointer group/header flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-accent-dim font-bold text-xl md:text-2xl">
                        {group.number}
                      </span>
                      <h3 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-ink group-hover/header:text-accent-dim transition-colors">
                        {group.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm md:text-base text-ink/65 max-w-2xl">
                      {group.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-start md:self-center shrink-0">
                    <span className="inline-block rounded-full bg-paper px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink/70 border border-ink/10">
                      {group.projectCount}
                    </span>

                    {/* Plus / Minus Expand Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleGroup(group.id);
                      }}
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? "Collapse" : "Expand"} ${group.title}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 bg-paper text-ink shadow-sm transition-all duration-300 group-hover/header:bg-ink group-hover/header:text-paper group-hover/header:border-ink"
                    >
                      <motion.span
                        animate={{ rotate: isExpanded ? 45 : 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="text-2xl font-light leading-none select-none"
                      >
                        +
                      </motion.span>
                    </button>
                  </div>
                </div>

                {/* Expandable Cards Grid */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key={`content-${group.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-8 pt-8 border-t border-ink/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {group.clients.map((client, idx) => (
                          <motion.div
                            key={`${client.client}-${idx}`}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.35,
                              delay: (idx % 6) * 0.04,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="flex flex-col justify-between rounded-2xl bg-[#141414] p-6 text-paper border border-white/10 hover:border-white/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group"
                          >
                            <div>
                              {/* Top tag & industry pill */}
                              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-accent/90">
                                  {client.tag}
                                </span>
                                <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/60">
                                  {client.industry}
                                </span>
                              </div>

                              {/* Client Title */}
                              <h4 className="font-display text-lg md:text-xl font-bold text-paper mb-2.5 group-hover:text-accent transition-colors">
                                {client.client}
                              </h4>

                              {/* Brief description */}
                              <p className="text-xs md:text-sm text-paper/70 leading-relaxed">
                                {client.description}
                              </p>
                            </div>

                            {/* Metrics Strip */}
                            <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-3 gap-2">
                              {client.metrics.map((m, mIdx) => (
                                <div key={mIdx} className="flex flex-col">
                                  <span className="font-display text-base md:text-lg font-bold text-paper">
                                    {m.value}
                                  </span>
                                  <span className="text-[10px] uppercase tracking-wider text-paper/50 leading-tight mt-0.5">
                                    {m.label}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
