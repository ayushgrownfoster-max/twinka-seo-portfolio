import type {
  CaseStudy,
  Service,
  Client,
  Testimonial,
  Insight,
  SiteStat,
  PortfolioProject,
} from "./types";

/**
 * ------------------------------------------------------------------------
 * API ABSTRACTION LAYER
 * ------------------------------------------------------------------------
 * Every WordPress request funnels through this file. Components never call
 * fetch() against the WP REST API directly — they call these functions.
 *
 * TO CONNECT REAL WORDPRESS:
 * 1. Set WORDPRESS_API_URL in .env.local, e.g.
 *      WORDPRESS_API_URL=https://cms.grownfoster.com/wp-json
 * 2. Register the "case_study", "insight", "testimonial", "service", and
 *    "client" custom post types + ACF field groups described in the
 *    project's CMS spec.
 * 3. Replace the body of each function below with a `fetchWP()` call
 *    (already stubbed out) that hits the matching REST route and maps the
 *    raw WP/ACF JSON onto the types in lib/types.ts.
 * 4. Delete the placeholder arrays at the bottom of this file.
 *
 * Nothing in /app or /components needs to change when you do this — that's
 * the point of the abstraction.
 * ------------------------------------------------------------------------
 */

const WORDPRESS_API_URL = process.env.WORDPRESS_API_URL;

/** Thin wrapper around fetch() with Next.js ISR caching baked in. Not used
 * yet (placeholder data is returned instead) but ready to switch on. */
async function fetchWP<T>(path: string, revalidateSeconds = 300): Promise<T> {
  if (!WORDPRESS_API_URL) {
    throw new Error(
      "WORDPRESS_API_URL is not set — see the header comment in lib/wordpress.ts"
    );
  }
  const res = await fetch(`${WORDPRESS_API_URL}${path}`, {
    next: { revalidate: revalidateSeconds },
  });
  if (!res.ok) throw new Error(`WordPress API error on ${path}: ${res.status}`);
  return res.json();
}

// ---------------------------------------------------------------------------
// Case studies
// ---------------------------------------------------------------------------

export async function getCaseStudies(): Promise<CaseStudy[]> {
  return PLACEHOLDER_CASE_STUDIES;
}

export async function getFeaturedCaseStudies(): Promise<CaseStudy[]> {
  return PLACEHOLDER_CASE_STUDIES.filter((c) => c.featured);
}

export async function getCaseStudyBySlug(
  slug: string
): Promise<CaseStudy | undefined> {
  return PLACEHOLDER_CASE_STUDIES.find((c) => c.slug === slug);
}

export async function getAdjacentCaseStudy(
  slug: string
): Promise<CaseStudy | undefined> {
  const idx = PLACEHOLDER_CASE_STUDIES.findIndex((c) => c.slug === slug);
  if (idx === -1) return undefined;
  return PLACEHOLDER_CASE_STUDIES[(idx + 1) % PLACEHOLDER_CASE_STUDIES.length];
}

export async function getIndustries(): Promise<string[]> {
  return Array.from(new Set(PLACEHOLDER_CASE_STUDIES.flatMap((c) => c.industry)));
}

export async function getServiceTags(): Promise<string[]> {
  return Array.from(new Set(PLACEHOLDER_CASE_STUDIES.flatMap((c) => c.services)));
}

// ---------------------------------------------------------------------------
// Services (agency capabilities section, not to be confused with the
// per-case-study "services" taxonomy above)
// ---------------------------------------------------------------------------

export async function getServices(): Promise<Service[]> {
  return PLACEHOLDER_SERVICES;
}

// ---------------------------------------------------------------------------
// Clients / logos
// ---------------------------------------------------------------------------

export async function getClients(): Promise<Client[]> {
  return PLACEHOLDER_CLIENTS;
}

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------

export async function getTestimonials(): Promise<Testimonial[]> {
  return PLACEHOLDER_TESTIMONIALS;
}

// ---------------------------------------------------------------------------
// Insights / blog
// ---------------------------------------------------------------------------

export async function getInsights(): Promise<Insight[]> {
  return PLACEHOLDER_INSIGHTS;
}

export async function getInsightBySlug(slug: string): Promise<Insight | undefined> {
  return PLACEHOLDER_INSIGHTS.find((i) => i.slug === slug);
}

// ---------------------------------------------------------------------------
// Portfolio / projects
// ---------------------------------------------------------------------------

export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  return PLACEHOLDER_PORTFOLIO;
}

export async function getPortfolioProjectBySlug(slug: string): Promise<PortfolioProject | undefined> {
  return PLACEHOLDER_PORTFOLIO.find((p) => p.slug === slug);
}

export async function getPortfolioProjectsByCategory(category: "performance" | "seo-search" | "b2b-outreach"): Promise<PortfolioProject[]> {
  return PLACEHOLDER_PORTFOLIO.filter((p) => p.category === category);
}

// ---------------------------------------------------------------------------
// Homepage stats strip
// ---------------------------------------------------------------------------

export async function getSiteStats(): Promise<SiteStat[]> {
  return [
    { value: "187K+", label: "Monthly Organic Visitors Scaled" },
    { value: "777+", label: "AI Search Citations Won" },
    { value: "180%", label: "Local Clinic Booking Growth" },
    { value: "14+", label: "SEO & Search Verticals" },
  ];
}

// ---------------------------------------------------------------------------
// PLACEHOLDER DATA
// Shaped exactly like the real content will be once WordPress is connected.
// Delete this section once fetchWP() is wired up.
// ---------------------------------------------------------------------------

const img = (seed: string, w = 1600, h = 1000): { url: string; alt: string; width: number; height: number } => ({
  url: `https://images.unsplash.com/${seed}?w=${w}&h=${h}&fit=crop`,
  alt: "",
  width: w,
  height: h,
});

const PLACEHOLDER_CASE_STUDIES: CaseStudy[] = [
  {
    slug: "dominos-43k-followers",
    title: "43K Followers in 6 Hours",
    shortTitle: "43K in 6 Hours",
    client: "Domino's",
    year: 2026,
    industry: ["Food & Beverage"],
    services: ["Social Media Marketing", "Creative Design"],
    platform: ["Instagram", "Twitter"],
    campaignType: "Real-time campaign",
    tags: ["social", "campaign", "real-time"],
    featured: true,
    thumbnail: img("photo-1513104890138-7c749659a591"),
    heroMedia: img("photo-1513104890138-7c749659a591", 2400, 1350),
    shortDescription:
      "A live, reactive social campaign that turned a single cultural moment into the brand's fastest follower growth on record.",
    description:
      "Domino's needed a way to show up inside a live cultural moment without looking like every other brand piling on. We built a real-time creative pipeline that could publish inside minutes, not days.",
    challenge:
      "Domino's social presence was consistent but predictable. During a major live event, the brand risked being drowned out by faster, louder competitors reacting in real time.",
    insight:
      "Audiences don't reward brands for showing up late to a moment — they reward the fastest, funniest, most specific reaction. Speed had to become a creative advantage, not a constraint.",
    strategy: [
      { label: "01", title: "War Room", body: "A live creative + community team embedded for the full event window." },
      { label: "02", title: "Modular Templates", body: "Pre-built layouts that could be filled with reactive copy in under 3 minutes." },
      { label: "03", title: "Always-on Listening", body: "Real-time social listening flagged trending moments as they happened." },
    ],
    solution:
      "A pre-approved library of on-brand templates let the team publish reactive posts within minutes of key moments, paired with a rapid-response approval flow.",
    execution: [
      { type: "image", layout: "full", media: img("photo-1571091718767-18b5b1457add", 2400, 1400) },
      { type: "image", layout: "half", media: img("photo-1571997478779-2adcbbe9ab2f") },
      { type: "image", layout: "half", media: img("photo-1601924582970-9238bcb495d9") },
    ],
    gallery: [
      { type: "image", layout: "full", media: img("photo-1601924582970-9238bcb495d9", 2400, 1400) },
      { type: "image", layout: "third", media: img("photo-1550547660-d9450f859349") },
      { type: "image", layout: "third", media: img("photo-1571091718767-18b5b1457add") },
      { type: "image", layout: "third", media: img("photo-1513104890138-7c749659a591") },
    ],
    headlineResult: { value: "43K", label: "Followers in 6 Hours" },
    stats: [
      { value: "43K+", label: "Followers" },
      { value: "6", label: "Hours" },
      { value: "3.4X", label: "Engagement" },
      { value: "+82%", label: "Reach" },
    ],
    testimonial: {
      quote:
        "Grow N Foster didn't just execute the campaign. They understood the business problem behind it.",
      name: "Anaya Kapoor",
      designation: "Head of Marketing",
      company: "Domino's India",
    },
    seo: {
      title: "Domino's: 43K Followers in 6 Hours | Grow N Foster",
      description:
        "How a real-time creative pipeline turned one cultural moment into Domino's fastest social growth on record.",
      canonical: "/work/dominos-43k-followers",
    },
  },
  {
    slug: "urbanest-real-estate-relaunch",
    title: "Rebuilding Trust in a Cold Market",
    shortTitle: "Rebuilding Trust",
    client: "Urbanest",
    year: 2025,
    industry: ["Real Estate"],
    services: ["Branding", "Lead Funnel Optimization", "Performance Marketing"],
    platform: ["Google Ads", "Meta Ads"],
    campaignType: "Brand relaunch",
    tags: ["branding", "lead-gen", "performance"],
    featured: true,
    thumbnail: img("photo-1560518883-ce09059eeffa"),
    heroMedia: img("photo-1560518883-ce09059eeffa", 2400, 1350),
    shortDescription:
      "A full identity and acquisition funnel relaunch that repositioned a mid-size developer as the most transparent name in the city.",
    description:
      "Urbanest had the inventory but not the trust. We rebuilt the brand positioning from the inside out, starting with the one thing buyers actually wanted: clarity.",
    challenge:
      "Rising interest rates and a string of delayed projects across the category had made buyers deeply skeptical of any new developer messaging.",
    insight:
      "In a low-trust category, the brand that shows its work — literally — wins. Transparency had to be a marketing principle, not a tagline.",
    strategy: [
      { label: "01", title: "Radical Transparency", body: "Live construction-progress updates integrated directly into lead nurture campaigns." },
      { label: "02", title: "Identity Reset", body: "A calmer, more editorial visual language distinct from competitor noise." },
      { label: "03", title: "Intent-first Media", body: "Performance campaigns built around high-intent search, not awareness." },
    ],
    solution:
      "A new identity system paired with transparent buyer nurture funnels and high-intent search ads, rebuilding confidence project by project.",
    execution: [
      { type: "image", layout: "full", media: img("photo-1600585154340-be6161a56a0c", 2400, 1400) },
      { type: "image", layout: "half", media: img("photo-1600607687939-ce8a6c25118c") },
      { type: "image", layout: "half", media: img("photo-1600566753086-00f18fb6b3ea") },
    ],
    gallery: [
      { type: "image", layout: "full", media: img("photo-1600607687939-ce8a6c25118c", 2400, 1400) },
      { type: "image", layout: "third", media: img("photo-1600566753086-00f18fb6b3ea") },
      { type: "image", layout: "third", media: img("photo-1600585154340-be6161a56a0c") },
      { type: "image", layout: "third", media: img("photo-1560518883-ce09059eeffa") },
    ],
    headlineResult: { value: "+193%", label: "Organic Growth" },
    stats: [
      { value: "+193%", label: "Organic Growth" },
      { value: "+87%", label: "Qualified Leads" },
      { value: "3.2X", label: "ROAS" },
      { value: "+120K", label: "Campaign Reach" },
    ],
    testimonial: {
      quote:
        "For the first time, our marketing delivered qualified buyers consistently.",
      name: "Rohan Mehta",
      designation: "VP Marketing",
      company: "Urbanest",
    },
    seo: {
      title: "Urbanest: Rebuilding Trust in a Cold Market | Grow N Foster",
      description:
        "A full identity and acquisition campaign that repositioned a real-estate developer around transparency.",
      canonical: "/work/urbanest-real-estate-relaunch",
    },
  },
  {
    slug: "carewell-healthcare-seo",
    title: "Owning Local Search in Healthcare",
    shortTitle: "Owning Local Search",
    client: "Carewell Clinics",
    year: 2025,
    industry: ["Healthcare"],
    services: ["SEO", "Local SEO", "Content Marketing"],
    platform: ["Google", "Web"],
    tags: ["seo", "local", "content"],
    featured: true,
    thumbnail: img("photo-1576091160399-112ba8d25d1d"),
    heroMedia: img("photo-1576091160399-112ba8d25d1d", 2400, 1350),
    shortDescription:
      "A city-by-city local SEO overhaul that took a 12-clinic network from page three to page one for its highest-intent searches.",
    description:
      "Carewell had strong clinical outcomes and near-invisible search presence. We rebuilt their local SEO foundation clinic by clinic.",
    challenge:
      "Patients were choosing competitors purely on search visibility — Carewell's actual quality of care never entered the decision.",
    insight:
      "Local healthcare search is won at the level of individual clinics, not the brand. Every location needed to be treated as its own SEO project.",
    strategy: [
      { label: "01", title: "Location Audits", body: "Clinic-by-clinic technical and content audits across all 12 sites." },
      { label: "02", title: "Structured Content", body: "Condition-specific pages built around real patient search intent." },
      { label: "03", title: "Review Velocity", body: "A systemized flow for collecting and responding to patient reviews." },
    ],
    solution:
      "Location-specific landing pages, structured data, and a review-generation system moved every clinic onto page one within two quarters.",
    execution: [
      { type: "image", layout: "full", media: img("photo-1519494026892-80bbd2d6fd0d", 2400, 1400) },
      { type: "image", layout: "half", media: img("photo-1587854692152-cbe660dbde88") },
      { type: "image", layout: "half", media: img("photo-1631217868264-e5b90bb7e133") },
    ],
    gallery: [
      { type: "image", layout: "full", media: img("photo-1587854692152-cbe660dbde88", 2400, 1400) },
      { type: "image", layout: "third", media: img("photo-1631217868264-e5b90bb7e133") },
      { type: "image", layout: "third", media: img("photo-1519494026892-80bbd2d6fd0d") },
      { type: "image", layout: "third", media: img("photo-1576091160399-112ba8d25d1d") },
    ],
    headlineResult: { value: "+312%", label: "Organic Bookings" },
    stats: [
      { value: "12/12", label: "Clinics on Page 1" },
      { value: "+312%", label: "Organic Bookings" },
      { value: "+58%", label: "Review Volume" },
      { value: "9mo", label: "Time to Rank" },
    ],
    seo: {
      title: "Carewell Clinics: Owning Local Search | Grow N Foster",
      description:
        "How a location-by-location SEO overhaul moved a 12-clinic healthcare network to page one.",
      canonical: "/work/carewell-healthcare-seo",
    },
  },
  {
    slug: "loomkraft-ecommerce-growth",
    title: "Scaling a D2C Brand Past Its Ceiling",
    shortTitle: "Scaling Past the Ceiling",
    client: "Loomkraft",
    year: 2026,
    industry: ["E-commerce", "Retail"],
    services: ["Performance Marketing", "Meta Ads", "Creative Design"],
    platform: ["Meta", "Web"],
    tags: ["ecommerce", "performance", "creative"],
    featured: false,
    thumbnail: img("photo-1441984904996-e0b6ba687e04"),
    heroMedia: img("photo-1441984904996-e0b6ba687e04", 2400, 1350),
    shortDescription:
      "A creative-testing engine that broke a plateaued D2C textile brand out of its growth ceiling.",
    description:
      "Loomkraft's paid performance had flatlined for two straight quarters. We rebuilt the creative testing process from scratch.",
    challenge:
      "CAC had crept up for six months straight while the same three ad creatives kept getting refreshed rather than replaced.",
    insight:
      "The brand wasn't out of audience — it was out of new ideas. Creative fatigue, not targeting, was the real ceiling.",
    strategy: [
      { label: "01", title: "Creative Velocity", body: "A weekly production line generating 15+ new ad concepts." },
      { label: "02", title: "Structured Testing", body: "A rigorous test-and-kill framework replacing gut-feel decisions." },
      { label: "03", title: "Catalog Expansion", body: "Dynamic product ads pulling from the full catalog, not bestsellers only." },
    ],
    solution:
      "A high-velocity creative pipeline paired with disciplined test-and-kill rules on ad spend broke the plateau within one quarter.",
    execution: [
      { type: "image", layout: "full", media: img("photo-1445205170230-053b83016050", 2400, 1400) },
      { type: "image", layout: "half", media: img("photo-1445205170230-053b83016050") },
      { type: "image", layout: "half", media: img("photo-1441984904996-e0b6ba687e04") },
    ],
    gallery: [
      { type: "image", layout: "full", media: img("photo-1445205170230-053b83016050", 2400, 1400) },
      { type: "image", layout: "third", media: img("photo-1441984904996-e0b6ba687e04") },
      { type: "image", layout: "third", media: img("photo-1441986300917-64674bd600d8") },
      { type: "image", layout: "third", media: img("photo-1472851294608-062f824d29cc") },
    ],
    headlineResult: { value: "-38%", label: "CAC" },
    stats: [
      { value: "-38%", label: "CAC" },
      { value: "+215%", label: "Revenue" },
      { value: "3.9X", label: "ROAS" },
      { value: "18", label: "New Creatives / Week" },
    ],
    seo: {
      title: "Loomkraft: Scaling a D2C Brand | Grow N Foster",
      description:
        "How a high-velocity creative testing engine broke a plateaued D2C brand's growth ceiling.",
      canonical: "/work/loomkraft-ecommerce-growth",
    },
  },
  {
    slug: "brightpath-education-branding",
    title: "Giving a New School a 100-Year Feel",
    shortTitle: "A 100-Year Feel",
    client: "Brightpath Schools",
    year: 2025,
    industry: ["Education"],
    services: ["Branding", "Inbound Marketing", "Enrollment Campaigns"],
    platform: ["Meta Ads", "Google Search"],
    tags: ["branding", "education", "lead-gen"],
    featured: false,
    thumbnail: img("photo-1523050854058-8df90110c9f1"),
    heroMedia: img("photo-1523050854058-8df90110c9f1", 2400, 1350),
    shortDescription:
      "A founding brand identity and enrollment campaign built to feel established on day one, not like a first-year startup.",
    description:
      "Brightpath was opening its doors for the first time but needed parents to trust it like an institution with decades behind it.",
    challenge:
      "New schools compete against institutions with generational trust. Brightpath had zero track record to point to.",
    insight:
      "Trust for a new school comes from craft and restraint, not from claims. The brand messaging had to look considered, not eager.",
    strategy: [
      { label: "01", title: "Heritage Cues", body: "A visual and copy language borrowing structure from long-established institutions." },
      { label: "02", title: "Founder Story", body: "Leading with the founding team's philosophy across paid and organic social." },
      { label: "03", title: "Enrollment Funnel", body: "A lead nurture funnel built around the actual parent decision journey." },
    ],
    solution:
      "A restrained, editorial identity and a targeted acquisition funnel structured around real parent questions replaced the generic new-school playbook.",
    execution: [
      { type: "image", layout: "full", media: img("photo-1580582932707-520aed937b7b", 2400, 1400) },
      { type: "image", layout: "half", media: img("photo-1503676260728-1c00da094a0b") },
      { type: "image", layout: "half", media: img("photo-1523050854058-8df90110c9f1") },
    ],
    gallery: [
      { type: "image", layout: "full", media: img("photo-1503676260728-1c00da094a0b", 2400, 1400) },
      { type: "image", layout: "third", media: img("photo-1580582932707-520aed937b7b") },
      { type: "image", layout: "third", media: img("photo-1523050854058-8df90110c9f1") },
      { type: "image", layout: "third", media: img("photo-1571260899304-425eee4c7efc") },
    ],
    headlineResult: { value: "92%", label: "Seats Filled at Launch" },
    stats: [
      { value: "92%", label: "Seats Filled at Launch" },
      { value: "+140%", label: "Enquiry Rate" },
      { value: "4.2X", label: "Site Time-on-Page" },
    ],
    seo: {
      title: "Brightpath Schools Branding | Grow N Foster",
      description:
        "A founding brand identity for a new school built to feel established from day one.",
      canonical: "/work/brightpath-education-branding",
    },
  },
  {
    slug: "meridian-fintech-launch",
    title: "Launching a Fintech Brand Nobody Had to Explain",
    shortTitle: "A Brand Nobody Had to Explain",
    client: "Meridian",
    year: 2026,
    industry: ["Finance", "Technology"],
    services: ["Branding", "Digital Marketing", "Acquisition Funnels"],
    platform: ["Google Ads", "Meta Ads"],
    tags: ["fintech", "branding", "launch"],
    featured: false,
    thumbnail: img("photo-1454165804606-c3d57bc86b40"),
    heroMedia: img("photo-1454165804606-c3d57bc86b40", 2400, 1350),
    shortDescription:
      "A category-defining launch identity and go-to-market campaign for a new consumer investing app.",
    description:
      "Meridian's product was simple; its category's marketing was not. We built a campaign that explained the value proposition clearly without jargon.",
    challenge:
      "Consumer fintech marketing had become a wall of jargon. Meridian risked launching into the same noise as everyone else.",
    insight:
      "The clearest fintech brand in the room wins the download. Plain language was the actual differentiator, not another feature callout.",
    strategy: [
      { label: "01", title: "Plain-language System", body: "An ad copy and messaging system that banned category jargon outright." },
      { label: "02", title: "Trust Signals", body: "Security and regulation made visually central across every ad creative." },
      { label: "03", title: "Launch Funnel", body: "A waitlist-to-download acquisition funnel tuned for a single hard launch day." },
    ],
    solution:
      "A jargon-free identity and launch campaign turned a crowded category pitch into a one-sentence promise, backed by a tightly tuned acquisition funnel.",
    execution: [
      { type: "image", layout: "full", media: img("photo-1611974789855-9c2a0a7236a3", 2400, 1400) },
      { type: "image", layout: "half", media: img("photo-1560472354-b33ff0c44a43") },
      { type: "image", layout: "half", media: img("photo-1454165804606-c3d57bc86b40") },
    ],
    gallery: [
      { type: "image", layout: "full", media: img("photo-1560472354-b33ff0c44a43", 2400, 1400) },
      { type: "image", layout: "third", media: img("photo-1611974789855-9c2a0a7236a3") },
      { type: "image", layout: "third", media: img("photo-1454165804606-c3d57bc86b40") },
      { type: "image", layout: "third", media: img("photo-1563986768609-322da13575f3") },
    ],
    headlineResult: { value: "50K", label: "Waitlist Signups" },
    stats: [
      { value: "50K", label: "Waitlist Signups" },
      { value: "+64%", label: "Day-1 Downloads vs Target" },
      { value: "2.1X", label: "ROAS" },
    ],
    seo: {
      title: "Meridian Fintech Launch | Grow N Foster",
      description:
        "A category-defining launch identity and go-to-market site for a consumer investing app.",
      canonical: "/work/meridian-fintech-launch",
    },
  },
];

const PLACEHOLDER_SERVICES: Service[] = [
  { number: "01", title: "Technical SEO", description: "Crawl budget optimization, Core Web Vitals, log-file analysis, indexation cleanup, and Schema.org structured data." },
  { number: "02", title: "On-Page SEO", description: "Search-intent mapping, semantic heading hierarchies, metadata optimization, and internal linking systems that lift rankings." },
  { number: "03", title: "Local SEO", description: "Google Business Profile optimization, NAP citation cleanup, geo-targeted landing pages, and review velocity workflows." },
  { number: "04", title: "Content SEO", description: "Bottom-of-funnel comparison pages, pillar-cluster hubs, and answer-first editorial content engineered to convert." },
  { number: "05", title: "AEO & GEO", description: "Entity-rich optimization and structured definitions built to win citations in AI Overviews, ChatGPT, Perplexity, and Gemini." },
  { number: "06", title: "Link Building", description: "White-hat digital PR, contextual editorial backlinks, competitor link-gap outreach, and domain authority growth." },
  { number: "07", title: "Google Business Profile", description: "Category architecture, service listings, post cadence, and Local 3-Pack ranking systems for multi-location brands." },
  { number: "08", title: "SEO, AEO & GEO", description: "End-to-end Search Console, GA4 organic attribution, Looker Studio dashboards, and AI citation tracking." },
];

const PLACEHOLDER_CLIENTS: Client[] = [
  "ThoughtSpot", "Numeric", "Riot Platforms", "UNA Fitness", "Digicomplish",
  "Netciples", "Primrose School", "Aptibit", "Bootz To Heelz", "MPME Abrasives",
  "Munshi OS", "Belt Conveyor Guarding", "Table Tutor", "Bell", "Check Point",
  "Sparx Digital", "Baruni Solutions", "Slatt Capital", "Swopelees", "Hypertel Group",
  "The Gate PM Management",
].map((name) => ({ name, logo: img(`photo-1560518883-ce09059eeffa`, 400, 200) }));

const PLACEHOLDER_TESTIMONIALS: Testimonial[] = [
  {
    quote: "Twinka's SEO and AI search visibility strategy delivered 187,000+ monthly organic visitors and hundreds of citations across AI search engines.",
    name: "Enterprise SaaS Lead",
    designation: "VP Marketing",
    company: "ThoughtSpot",
  },
  {
    quote: "Our technical SEO and BOFU content cluster overhaul scaled us to 39,000+ monthly organic visitors and 777+ AI-cited pages in a competitive SaaS category.",
    name: "Growth Lead",
    designation: "Head of Growth",
    company: "Numeric",
  },
  {
    quote: "Cleaning up our local citations and optimizing Google Business Profile put our clinic into the Local 3-Pack and grew organic bookings by 180%.",
    name: "Clinic Founder",
    designation: "Lead Dentist",
    company: "Dr. Ankur Dental Clinic",
  },
];

const PLACEHOLDER_INSIGHTS: Insight[] = [
  {
    slug: "creative-fatigue-is-a-growth-problem",
    title: "Creative Fatigue Is a Growth Problem, Not a Content Problem",
    excerpt: "Why plateaued paid performance is usually a creative-supply issue in disguise.",
    content: "Full article content goes here — sourced from WordPress as rendered HTML/blocks.",
    featuredImage: img("photo-1553877522-43269d4ea984", 1600, 1000),
    author: "Grow N Foster Team",
    categories: ["Performance Marketing"],
    tags: ["paid media", "creative"],
    publishedAt: "2026-06-02",
    readingTime: 6,
  },
  {
    slug: "local-seo-is-won-clinic-by-clinic",
    title: "Local SEO Is Won Clinic by Clinic, Not Brand by Brand",
    excerpt: "What a 12-location healthcare rollout taught us about treating every location as its own project.",
    content: "Full article content goes here — sourced from WordPress as rendered HTML/blocks.",
    featuredImage: img("photo-1576091160399-112ba8d25d1d", 1600, 1000),
    author: "Grow N Foster Team",
    categories: ["SEO"],
    tags: ["local seo", "healthcare"],
    publishedAt: "2026-05-14",
    readingTime: 5,
  },
  {
    slug: "the-case-for-boring-brand-launches",
    title: "The Case for a Boring Fintech Brand Launch",
    excerpt: "Plain language beat clever positioning for one consumer investing app's first 50,000 users.",
    content: "Full article content goes here — sourced from WordPress as rendered HTML/blocks.",
    featuredImage: img("photo-1454165804606-c3d57bc86b40", 1600, 1000),
    author: "Grow N Foster Team",
    categories: ["Branding"],
    tags: ["fintech", "launch"],
    publishedAt: "2026-04-22",
    readingTime: 7,
  },
];

export const PLACEHOLDER_PORTFOLIO: PortfolioProject[] = [
  // --- TECHNICAL & SAAS SEO ---
  {
    slug: "thoughtspot-technical-seo",
    title: "ThoughtSpot Enterprise Technical SEO & Taxonomy",
    category: "performance",
    description: "Enterprise technical SEO, structured hub pages, and Schema.org architecture driving 187K+ monthly organic visitors.",
    longDescription: "Re-architected content taxonomy, resolved crawl-budget waste, implemented Schema.org semantic data graphs, and built internal link hubs across core AI analytics product and solution clusters.",
    tags: ["Technical SEO", "Site Architecture", "Schema.org"],
    techStack: ["Google Search Console", "Semrush", "Ahrefs", "Schema.org", "Screaming Frog"],
    client: "ThoughtSpot",
    year: 2026,
    thumbnail: img("photo-1551288049-bebda4e38f71"),
    screenshots: [
      img("photo-1551288049-bebda4e38f71"),
      img("photo-1460925895917-afdab827c52f"),
      img("photo-1504868584819-f8e8b4b6d7e3")
    ],
    liveUrl: "https://www.thoughtspot.com",
    challenge: "Fragmented URL taxonomy and low organic footprint for emerging enterprise AI analytics search terms.",
    solution: "Built semantic topic clusters, consolidated duplicate intent pages, and restructured internal link equity across priority commercial hubs."
  },
  {
    slug: "aura-living-ecommerce-seo",
    title: "Aura Living E-Commerce Collection & Schema SEO",
    category: "performance",
    description: "Faceted navigation cleanup, Product schema, and collection-page SEO scaling non-brand organic traffic by +165%.",
    longDescription: "Eliminated duplicate faceted parameter indexation, optimized collection-level copy and metadata, and deployed rich Product & Review schema across high-margin home decor categories.",
    tags: ["E-Commerce SEO", "Technical SEO", "Core Web Vitals"],
    techStack: ["Google Search Console", "Screaming Frog", "Ahrefs", "Schema.org", "Google Analytics 4"],
    client: "Aura Living Goods",
    year: 2026,
    thumbnail: img("photo-1441984904996-e0b6ba687e04"),
    screenshots: [
      img("photo-1441984904996-e0b6ba687e04"),
      img("photo-1441986300917-64674bd600d8"),
      img("photo-1472851294608-062f824d29cc")
    ],
    liveUrl: "https://search.google.com/search-console",
    challenge: "Index bloat from filter URLs and under-optimized category pages losing non-brand shopping queries.",
    solution: "Implemented canonical rules, robots directives, and intent-rich collection hubs that lifted non-brand organic clicks by 165%."
  },
  {
    slug: "urbanest-organic-search-relaunch",
    title: "Urbanest Real Estate Organic Search Relaunch",
    category: "performance",
    description: "High-intent property search architecture and editorial landing pages driving +193% organic traffic growth.",
    longDescription: "Rebuilt property location pages around buyer-ready search intent, added FAQ and Residence schema, and strengthened internal linking from neighborhood guides to project pages.",
    tags: ["On-Page SEO", "Real Estate SEO", "Content Architecture"],
    techStack: ["Google Search Console", "Semrush", "Google Analytics 4", "Schema.org", "Looker Studio"],
    client: "Urbanest",
    year: 2025,
    thumbnail: img("photo-1560518883-ce09059eeffa"),
    screenshots: [
      img("photo-1560518883-ce09059eeffa"),
      img("photo-1600585154340-be6161a56a0c"),
      img("photo-1600607687939-ce8a6c25118c")
    ],
    liveUrl: "https://search.google.com/search-console",
    challenge: "Thin project pages failing to rank for competitive neighborhood and ready-to-move buyer queries.",
    solution: "Created structured location hubs with transparent project milestones and local buyer FAQs, lifting organic growth by 193%."
  },
  // --- AEO & AI SEARCH VISIBILITY ---
  {
    slug: "thoughtspot-ai-seo",
    title: "ThoughtSpot AI Search & Organic Authority",
    category: "seo-search",
    description: "Enterprise AEO & GEO optimization driving 187K+ monthly organic visitors and AI answer engine citations.",
    longDescription: "Produced answer-first content, entity definitions, and structured Schema.org graphs engineered to be indexed and cited by Google AI Overviews, Perplexity, ChatGPT, and Gemini.",
    tags: ["AEO & GEO", "AI Search Citations", "Entity SEO"],
    techStack: ["Google Search Console", "Semrush", "Ahrefs", "Schema.org", "Screaming Frog"],
    client: "ThoughtSpot",
    year: 2026,
    thumbnail: img("photo-1432888498266-38ffec3eaf0a"),
    screenshots: [
      img("photo-1432888498266-38ffec3eaf0a"),
      img("photo-1616469829581-73993eb86b02"),
      img("photo-1599658880436-c61792e70672")
    ],
    liveUrl: "https://www.thoughtspot.com",
    challenge: "Minimal brand presence in zero-click AI Overviews and LLM answer engine citations for BI & analytics queries.",
    solution: "Built entity-rich glossaries, concise answer blocks, and structured comparison tables that secured consistent AI search citations."
  },
  {
    slug: "numeric-accounting-seo",
    title: "Numeric Accounting AI Visibility Engine",
    category: "seo-search",
    description: "B2B SaaS search visibility strategy resulting in 39,000+ monthly organic visitors and 777+ AI-cited pages.",
    longDescription: "Developed targeted technical accounting guides, close-checklist templates, and comparison pages that captured finance leaders searching for automated month-end close software.",
    tags: ["Content SEO", "SaaS Growth", "AEO & GEO"],
    techStack: ["Semrush", "Google Analytics 4", "SurferSEO", "Ahrefs", "Google Search Console"],
    client: "Numeric",
    year: 2025,
    thumbnail: img("photo-1454165804606-c3d57bc86b40"),
    screenshots: [
      img("photo-1454165804606-c3d57bc86b40"),
      img("photo-1504711434969-e33886168f5c"),
      img("photo-1551288049-bebda4e38f71")
    ],
    liveUrl: "https://www.numeric.io",
    challenge: "Competing with incumbent legacy accounting portals that held top rankings for generic search terms.",
    solution: "Focused on high-intent bottom-of-funnel comparison terms and structured data schemas that won 777+ AI-cited pages."
  },
  {
    slug: "planora-bofu-content-seo",
    title: "Planora BIM Viewer BOFU Search Authority",
    category: "seo-search",
    description: "Bottom-of-funnel pillar guides and comparison hubs generating 42+ organic enterprise demos per month.",
    longDescription: "Mapped engineering and architecture search intent into technical workflow guides, file-format landing pages, and competitor comparison hubs that convert organic visitors into product demos.",
    tags: ["BOFU Content SEO", "SaaS SEO", "Keyword Strategy"],
    techStack: ["Ahrefs", "Google Search Console", "Google Analytics 4", "Schema.org", "Looker Studio"],
    client: "Planora BIM Viewer",
    year: 2026,
    thumbnail: img("photo-1553877522-43269d4ea984"),
    screenshots: [
      img("photo-1553877522-43269d4ea984"),
      img("photo-1542744173-8e7e53415bb0"),
      img("photo-1611532736597-de2d4265fba3")
    ],
    liveUrl: "https://search.google.com/search-console",
    challenge: "High-value technical keywords dominated by legacy desktop CAD vendors.",
    solution: "Targeted underserved WebGL and cloud BIM review queries with deep technical documentation and schema markup."
  },
  // --- LOCAL & CONTENT SEO ---
  {
    slug: "dr-ankur-local-seo",
    title: "Dr. Ankur Local 3-Pack & Clinic Ranking",
    category: "b2b-outreach",
    description: "Local SEO overhaul, Google Business Profile optimization, and citation cleanup driving 180% booking growth.",
    longDescription: "Elevated clinic visibility into the top 3 on Google Maps for all key local dental searches. Created hyper-local service pages and a repeatable post-treatment review velocity workflow.",
    tags: ["Local SEO", "Google Business Profile", "Review Velocity"],
    techStack: ["Google Business Profile", "BrightLocal", "Google Maps", "Schema.org", "Google Search Console"],
    client: "Dr. Ankur Dental Clinic",
    year: 2025,
    thumbnail: img("photo-1576091160399-112ba8d25d1d"),
    screenshots: [
      img("photo-1576091160399-112ba8d25d1d"),
      img("photo-1519494026892-80bbd2d6fd0d"),
      img("photo-1572044162444-ad60f128bdea")
    ],
    liveUrl: "https://business.google.com",
    challenge: "Inconsistent directory listings and low Google Map visibility causing local patients to choose competitor clinics.",
    solution: "Cleaned up 100% of NAP citations across local aggregators, optimized GBP categories, and launched geo-targeted treatment pages."
  },
  {
    slug: "carewell-multi-location-seo",
    title: "Carewell 12-Clinic Local SEO Rollout",
    category: "b2b-outreach",
    description: "Clinic-by-clinic local SEO overhaul moving 12/12 healthcare locations onto Page 1 with +312% organic bookings.",
    longDescription: "Audited every clinic location individually, built condition-specific landing pages with MedicalClinic schema, and implemented a unified review-generation and GBP update cadence.",
    tags: ["Multi-Location SEO", "Healthcare SEO", "Local 3-Pack"],
    techStack: ["Google Business Profile", "Screaming Frog", "BrightLocal", "Schema.org", "Google Analytics 4"],
    client: "Carewell Clinics",
    year: 2025,
    thumbnail: img("photo-1519494026892-80bbd2d6fd0d"),
    screenshots: [
      img("photo-1519494026892-80bbd2d6fd0d"),
      img("photo-1587854692152-cbe660dbde88"),
      img("photo-1631217868264-e5b90bb7e133")
    ],
    liveUrl: "https://business.google.com",
    challenge: "Patients were choosing competitors on search visibility alone despite Carewell's clinical reputation.",
    solution: "Treated each of the 12 clinics as its own dedicated local SEO project, landing 12/12 locations on Page 1."
  },
  {
    slug: "biogen-organics-content-seo",
    title: "BioGen Organics Editorial & Snippet SEO",
    category: "b2b-outreach",
    description: "Ingredient glossary clusters and product FAQ schema winning 85+ featured snippets and +220% blog-to-cart traffic.",
    longDescription: "Built a structured skincare ingredient glossary and dermatologist-reviewed editorial hub linking directly to high-margin product collections with clean internal anchor architecture.",
    tags: ["Content SEO", "Featured Snippets", "D2C Organic"],
    techStack: ["Semrush", "Ahrefs", "Google Search Console", "SurferSEO", "Schema.org"],
    client: "BioGen Organics",
    year: 2026,
    thumbnail: img("photo-1552664730-d307ca884978"),
    screenshots: [
      img("photo-1552664730-d307ca884978"),
      img("photo-1519389950473-47ba0277781c"),
      img("photo-1542744094-3a31f272c490")
    ],
    liveUrl: "https://search.google.com/search-console",
    challenge: "Over-reliance on paid social with minimal non-brand organic discovery for skincare ingredients.",
    solution: "Launched structured pillar-cluster content hubs and FAQ schema that captured 85+ featured snippets."
  }
];
