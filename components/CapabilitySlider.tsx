"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface CapabilitySlide {
  id: string;
  number: string;
  title: string;
  tag: string;
  description: string;
  stat: string;
  statLabel: string;
  linkHref: string;
}

const CAPABILITIES: CapabilitySlide[] = [
  {
    id: "technical-seo",
    number: "01",
    title: "Technical SEO",
    tag: "CRAWL, SPEED & SCHEMA",
    description:
      "Log-file audits, Core Web Vitals optimization, indexation cleanup, XML sitemaps, and Schema.org structured data.",
    stat: "187K+",
    statLabel: "Monthly Organic Visits",
    linkHref: "/#services",
  },
  {
    id: "on-page-seo",
    number: "02",
    title: "On-Page SEO",
    tag: "INTENT & ARCHITECTURE",
    description:
      "Search-intent mapping, semantic heading hierarchies, meta optimization, and internal linking systems that lift rankings.",
    stat: "+193%",
    statLabel: "Organic Traffic Growth",
    linkHref: "/#services",
  },
  {
    id: "local-seo",
    number: "03",
    title: "Local SEO",
    tag: "GBP & LOCAL 3-PACK",
    description:
      "Google Business Profile optimization, NAP citation cleanup, geo-targeted landing pages, and review velocity workflows.",
    stat: "180%",
    statLabel: "Local Booking Growth",
    linkHref: "/#services",
  },
  {
    id: "content-seo",
    number: "04",
    title: "Content SEO",
    tag: "TOPIC CLUSTERS & BOFU",
    description:
      "Bottom-of-funnel comparison pages, pillar-cluster hubs, and answer-first editorial content engineered to convert.",
    stat: "39K+",
    statLabel: "SaaS Monthly Visitors",
    linkHref: "/#services",
  },
  {
    id: "aeo-geo",
    number: "05",
    title: "AEO & GEO",
    tag: "AI SEARCH VISIBILITY",
    description:
      "Entity-rich optimization and structured definitions built to win citations in AI Overviews, ChatGPT, Perplexity, and Gemini.",
    stat: "777+",
    statLabel: "AI-Cited Pages Won",
    linkHref: "/#services",
  },
  {
    id: "link-building",
    number: "06",
    title: "Link Building",
    tag: "OFF-PAGE & AUTHORITY",
    description:
      "White-hat digital PR, contextual editorial backlinks, competitor link-gap outreach, and domain authority growth.",
    stat: "12/12",
    statLabel: "Locations on Page 1",
    linkHref: "/#services",
  },
];

export default function CapabilitySlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const maxIndex = Math.max(0, CAPABILITIES.length - visibleCount);

  // Auto-advance slider every 4 seconds unless hovered
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section
      className="border-y border-ink/10 py-12 bg-paper relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-site px-6 md:px-10">
        {/* Header & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink/50">
              SEO &amp; ORGANIC SEARCH CAPABILITIES
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              aria-label="Previous capability"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink transition-all hover:bg-ink hover:text-paper hover:border-ink"
            >
              ←
            </button>
            <button
              onClick={handleNext}
              aria-label="Next capability"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink transition-all hover:bg-ink hover:text-paper hover:border-ink"
            >
              →
            </button>
          </div>
        </div>

        {/* Slider viewport */}
        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{
              x: `-${currentIndex * (100 / visibleCount)}%`,
            }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
          >
            {CAPABILITIES.map((item, idx) => (
              <div
                key={item.id}
                className="w-full shrink-0 md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-ink/10 bg-mist/40 p-6 md:p-8 transition-all duration-300 hover:border-ink/30 hover:bg-mist/70 hover:shadow-lg">
                  <div>
                    {/* Top line: number + tag */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-xs font-bold text-ink/40">
                        {item.number}
                      </span>
                      <span className="inline-flex items-center rounded-full border border-ink/10 bg-paper/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink/70">
                        {item.tag}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-xl md:text-2xl font-bold text-ink group-hover:text-ink/90 transition-colors">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-3 text-sm text-ink/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom metrics + link */}
                  <div className="mt-8 pt-5 border-t border-ink/10 flex items-end justify-between">
                    <div>
                      <span className="block font-display text-2xl font-bold text-ink">
                        {item.stat}
                      </span>
                      <span className="text-[11px] font-medium text-ink/50 uppercase tracking-wider">
                        {item.statLabel}
                      </span>
                    </div>
                    <Link
                      href={item.linkHref}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-ink/80 transition-colors group-hover:text-ink"
                    >
                      <span>Explore</span>
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex justify-center gap-2">
          {CAPABILITIES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === i
                  ? "w-8 bg-ink"
                  : "w-2 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
