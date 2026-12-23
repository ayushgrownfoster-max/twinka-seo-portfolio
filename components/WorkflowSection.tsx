"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

interface WorkflowStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

const STEPS: WorkflowStep[] = [
  {
    number: "01",
    title: "Discovery & search goals",
    description:
      "We align on target organic revenue, high-value keyword themes, priority markets, ICP search behavior, and ranking benchmarks.",
    deliverable: "You get: An SEO growth blueprint",
  },
  {
    number: "02",
    title: "Technical audit & gap analysis",
    description:
      "I crawl your site, inspect Core Web Vitals, indexation, backlink profile, and competitor share of voice to build a 90-day roadmap.",
    deliverable: "You get: A full technical SEO audit",
  },
  {
    number: "03",
    title: "Keyword & entity architecture",
    description:
      "Search-intent clusters, site taxonomy, Schema.org markup, and internal linking maps designed for both Google and AI search engines.",
    deliverable: "You get: Content & hub architecture",
  },
  {
    number: "04",
    title: "On-page, content & local rollout",
    description:
      "Publishing BOFU comparison pages, pillar guides, metadata upgrades, and Google Business Profile optimizations with clean QA.",
    deliverable: "You get: Ranking-ready search assets",
  },
  {
    number: "05",
    title: "Authority & AI citation growth",
    description:
      "Contextual link acquisition, citation cleanup, structured FAQs, and entity signals to capture Page 1 spots and AI answer citations.",
    deliverable: "You get: Compounding domain authority",
  },
  {
    number: "06",
    title: "Rank tracking & conversion SEO",
    description:
      "Transparent weekly reporting in GSC, GA4, and Looker Studio connecting keyword gains directly to leads, demos, and revenue.",
    deliverable: "You get: Weekly SEO impact reports",
  },
];

export default function WorkflowSection() {
  return (
    <section id="workflow" className="px-6 py-28 md:px-10 bg-mist/40 border-y border-ink/5">
      <div className="mx-auto max-w-site">
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="SEO WORKFLOW"
            lines={["From technical audit to", "compounding organic traffic"]}
          />
          <p className="mt-6 text-base md:text-lg text-ink/70 leading-relaxed max-w-2xl">
            A proven 6-stage SEO framework running behind every engagement to build durable rankings, AI search visibility, and measurable organic pipeline.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col justify-between rounded-2xl bg-paper p-8 shadow-sm border border-ink/8 hover:shadow-md hover:border-ink/20 transition-all duration-300"
            >
              <div>
                <span className="font-display text-accent-dim font-bold text-2xl md:text-3xl block mb-4">
                  {step.number}
                </span>
                <h3 className="font-display text-xl md:text-2xl font-bold text-ink mb-3 group-hover:text-accent-dim transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-ink/70 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-ink/10">
                <span className="inline-block rounded-full bg-mist px-3.5 py-1.5 text-xs font-semibold text-ink/80 border border-ink/10">
                  {step.deliverable}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
