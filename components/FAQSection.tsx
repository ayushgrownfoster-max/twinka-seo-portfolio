"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "Which SEO services work best for my business?",
    answer:
      "It depends on your growth model: B2B SaaS brands see compounding pipeline from technical SEO, BOFU content clusters, and AEO/GEO citations, while multi-location clinics, schools, and local services win fastest with Google Business Profile and Local 3-Pack optimization.",
  },
  {
    question: "How do you track rankings, traffic, and AI search citations?",
    answer:
      "We pair Google Search Console and GA4 conversion tracking with Looker Studio dashboards, Semrush/Ahrefs visibility monitoring, and dedicated citation checks across Google AI Overviews, ChatGPT, Perplexity, and Gemini.",
  },
  {
    question: "Do you handle international and multi-region SEO?",
    answer:
      "Yes. I manage technical, content, and local SEO campaigns for global teams across India, the USA, Canada, the UK, Australia, Dubai, and the GCC—including hreflang setup, regional keyword research, and localized landing pages.",
  },
  {
    question: "What do you need from my team to get started?",
    answer:
      "A brief on your business goals and target markets, plus read access to Google Search Console, Google Analytics 4, and your CMS (or dev team contact) so we can run the initial technical audit quickly.",
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="px-6 py-28 md:px-10 bg-paper">
      <div className="mx-auto max-w-site">
        <div className="max-w-3xl mb-16">
          <SectionHeading
            eyebrow="SEO FAQ"
            lines={["Questions about my", "SEO services"]}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5% 0px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onClick={() => toggle(idx)}
                className="cursor-pointer rounded-2xl bg-mist/50 p-6 md:p-8 border border-ink/8 hover:border-ink/20 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-lg md:text-xl font-bold text-ink">
                    {faq.question}
                  </h3>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink/5 text-ink text-sm font-semibold">
                    {isOpen ? "−" : "+"}
                  </span>
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-sm md:text-base text-ink/70 leading-relaxed pt-2 border-t border-ink/10">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
