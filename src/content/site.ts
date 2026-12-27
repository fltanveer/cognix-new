export const site = {
  name: "Cognixlab",
  legalName: "Cognixlab LLC",
  /** Other spellings people search for. Used in schema so Google ties them to this site, not to look-alike brands. */
  alternateName: ["CognixLab", "Cognix Lab", "Cognixlab LLC"],
  /**
   * The one-line description used in schema and to copy, word for word, into G2, Clutch, GoodFirms, DesignRush,
   * LinkedIn and the Google Business Profile. Keep every listing identical to this.
   */
  description:
    "Cognixlab is an AI workflow automation and custom software company in Burlington, MA, serving growing companies in Boston and New York. We connect disconnected tools and automate manual work, starting with a fixed-price workflow assessment.",
  /** When the main copy last changed site-wide. The sitemap falls back to this for pages not listed in `pageUpdated`. */
  contentUpdated: "2026-11-29",
  url: "https://cognixlab.co",
  email: "contact@cognixlab.co",
  phone: "+1 781 227 5492",
  phoneHref: "tel:+17812275492",
  address: { street: "23 Marrett Rd", city: "Burlington", region: "MA", zip: "01803", country: "US" },
  // Existing Calendly event. Create a 30-minute "Workflow Review" event type and swap the URL + minutes.
  booking: {
    url: "https://calendly.com/zakaria-mahmud-bappy/45min",
    minutes: 45,
    label: "Free Workflow Review",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/cognixlab-co",
    x: "https://x.com/Cognixlab",
    instagram: "https://instagram.com/cognixlab.1/",
    facebook: "https://www.facebook.com/Cognixlab.1",
  },
  /** Third-party profiles of this same company. Listed in schema `sameAs`; their descriptions and address must match this file. */
  directories: {
    clutch: "https://clutch.co/profile/cognixlab",
    g2: "https://www.g2.com/sellers/cognixlab",
    goodfirms: "https://www.goodfirms.co/company/cognixlab",
    designrush: "https://www.designrush.com/agency/profile/cognixlab",
  },
  /** Cities named in titles and schema. The office is in Burlington; these are the markets served. */
  serviceAreas: ["Boston", "New York"],
  positioning:
    "Cognixlab helps growing companies in Boston and New York remove manual work and connect disconnected tools, starting with a fixed-price workflow assessment and moving to a focused AI or software pilot only when the numbers justify it.",
};

const REVISED = "2026-12-13";
/**
 * The day each page's own copy last changed, for the sitemap's lastmod. Update a page's entry when you edit its words,
 * not for design or code changes: Google ignores lastmod once it stops matching real edits.
 */
export const pageUpdated: Record<string, string> = {
  "/": REVISED,
  "/contact": "2026-11-25",
  // Same date as the "Last updated" line printed on each legal page.
  "/privacy": "2026-10-31",
  "/terms": "2026-10-31",
  "/data-handling": "2026-10-31",
  "/accessibility": "2026-10-31",
  "/services/ai-automation": REVISED,
  "/services/custom-software": REVISED,
  "/services/product-ux": REVISED,
  "/services/seo-digital-marketing": "2026-12-22",
  "/services": "2026-12-22",
  "/industries/insurance-inspections": REVISED,
  "/industries/architecture-construction": REVISED,
  "/industries/healthcare-practices": REVISED,
  "/work": "2026-12-26",
  "/work/aixaiot": "2026-12-26",
  "/work/hr-pivot-works": "2026-12-26",
  "/work/drive": "2026-11-10",
  "/work/revexia": "2026-11-10",
  "/work/flowcite": "2026-11-10",
  "/work/dome": "2026-11-10",
  "/work/tms": "2026-11-10",
  "/work/ldma": "2026-11-10",
  "/work/studylity": "2026-11-10",
  "/work/phc-aesthetic": "2026-11-14",
  "/work/jvs-management": "2026-11-14",
  "/work/landing-pages": "2026-11-14",
  "/work/live-sites": "2026-11-14",
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

/** One block of long-form copy on a service or industry page. Facts only: every number here also appears in a case study, tier or FAQ. */
export type Detail = { title: string; body: string[]; link?: { label: string; href: string } };

export type Service = {
  slug: string;
  name: string;
  /** Search phrase buyers use: leads the page H1 as its kicker line, above the service name. */
  h1: string;
  short: string;
  problem: string;
  pain: string[];
  deliverables: string[];
  timeline: { step: string; detail: string }[];
  proofSlug: string;
  proofLine: string;
  priceSignal: string;
  cta: string;
  details: Detail[];
  faqs: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
  /** Offered alongside the core services, not as a main line. None at the moment. */
  addon?: { label: string };
};

export const services: Service[] = [
  {
    slug: "ai-automation",
    name: "AI & Workflow Automation",
    h1: "AI workflow automation services for Boston companies",
    short: "Find the manual steps that cost you most, then automate the ones where the numbers work.",
    problem: "Your team re-keys the same data into three systems, chases approvals in email, and builds the weekly report by hand.",
    pain: [
      "Same customer data typed into the CRM, the spreadsheet and the invoice",
      "Approvals that live in someone's inbox",
      "Reports assembled by hand every Friday",
      "AI pilots that demoed well and never reached production",
    ],
    deliverables: [
      "Map of one core workflow with the cost of each manual step",
      "Data readiness report: what is clean, what is missing, what is risky",
      "Working proof of concept on your own data",
      "Go / no-go recommendation with a scoped pilot and budget",
      "Production automation or AI agent, integrated with the tools you already use",
      "Monitoring and a handover your team can run",
    ],
    timeline: [
      { step: "Week 1–2", detail: "Workflow Assessment: interviews, process map, data review, proof of concept" },
      { step: "Week 3–8", detail: "Pilot: one workflow automated end to end, measured against the baseline" },
      { step: "Ongoing", detail: "Extend to the next workflow only when the pilot pays for itself" },
    ],
    proofSlug: "auto-inspect",
    proofLine: "Auto Inspect: four-view vehicle inspection to an annotated PDF report in 1 min 47 s.",
    priceSignal: "Workflow Assessment $4,500 fixed · Pilots from $12,000",
    cta: "Scope your assessment",
    details: [
      {
        title: "What AI workflow automation covers",
        body: [
          "Most manual work sits between tools, not inside them. Someone copies a lead from an email into the CRM, re-types an order into accounting, or chases an approval that stalled in an inbox. Automation takes over those steps, so data moves once and people handle the exceptions.",
          "We use plain rules for the predictable steps and AI for the ones that need judgment, such as reading an email, a document or a photo. Your people still make the decisions.",
        ],
      },
      {
        title: "How we choose what to automate first",
        body: [
          "We start with one workflow, not the whole company. During the Workflow Assessment we interview the people who do the work, map every step and put a cost on the manual ones. We also review the data behind the process: what is clean, what is missing and what is risky.",
          "The result is a go or no-go recommendation with a scoped pilot and a budget. If the numbers don't support building anything, you find out after two weeks instead of six months.",
        ],
        link: { label: "Compare the engagement stages and prices", href: "/pricing" },
      },
      {
        title: "What we connect and automate",
        body: [
          "The usual starting points are the CRM, accounting, shared inboxes, spreadsheets, document stores and internal databases. We connect them through their APIs, or through exports when there is no API.",
          "Common first projects are data entry between systems, approvals and follow-ups, weekly reports, document intake and extraction, and field reports built from photos.",
        ],
      },
      {
        title: "An example in production: Auto Inspect",
        body: [
          "Vehicle inspections used to take 45 minutes each, with inconsistent photos and reports written by hand. We built a five-stage pipeline: guided photo capture, quality checks, damage detection, annotation and report generation.",
          "A report now takes 1 minute 47 seconds. The system processes 2,400+ reports a month and saves 140+ hours a week across field adjusters and claims review.",
        ],
        link: { label: "Read the Auto Inspect case study", href: "/work/auto-inspect" },
      },
      {
        title: "How your data is handled",
        body: [
          "We sign an NDA before discovery and ask only for the access the work needs. Personal data is masked before it reaches a model, and client data is never used for training. A pilot also includes access controls, a monitoring dashboard and a handover, so your team can see what the automation did and run it without us.",
        ],
        link: { label: "See how we handle client data", href: "/data-handling" },
      },
    ],
    faqs: [
      { q: "What if AI isn't the right fix?", a: "Then we say so in the assessment. A lot of manual work disappears with a better integration or a simple rule, and that is cheaper to build and run." },
      { q: "Where does our data go?", a: "It stays in infrastructure you control or approve. We sign an NDA before discovery, mask personal data before it reaches a model, and never use client data to train anything." },
      { q: "Which tools do you integrate with?", a: "Whatever you run today: CRMs, accounting, inboxes, spreadsheets, document stores and internal databases. If it has an API or an export, we can usually connect it." },
      { q: "How much does AI workflow automation cost?", a: "Most clients start with a Workflow Assessment at a fixed $4,500, about two weeks. A pilot that automates one workflow end to end starts from $12,000, and multi-workflow implementation starts from $25,000. The first Workflow Review call is free." },
      { q: "How long until an automation is running?", a: "The two-week assessment ends with a working proof of concept on your own data. A production pilot then takes four to six weeks, measured against the baseline we recorded in the assessment." },
      { q: "What happens after the pilot?", a: "We extend to the next workflow only when the pilot pays for itself. Larger rollouts run three to six months, and ongoing support is a monthly retainer sized to the systems we built." },
    ],
    metaTitle: "AI Workflow Automation Services in Boston | Cognixlab",
    metaDescription: "Fixed-price workflow assessment, then a measured AI or automation pilot. Cognixlab removes manual work for growing companies in Boston and New York.",
  },
  {
    slug: "custom-software",
    name: "Custom Software",
    h1: "Custom software development for Boston companies",
    short: "Software that fits how your business actually runs, and talks to everything else you use.",
    problem: "Off-the-shelf tools cover 80% of the job. Your team covers the other 20% with spreadsheets and workarounds.",
    pain: [
      "A core process that no SaaS product handles well",
      "Internal tools held together with exports and macros",
      "A product idea that needs AI built in, not bolted on",
    ],
    deliverables: [
      "Technical scope with architecture diagram and fixed milestones",
      "Web, mobile or desktop application, built and tested in stages",
      "Integrations with your existing systems through their APIs",
      "AI components (vision, document extraction, retrieval) where they earn their place",
      "Documentation, handover and support plan",
    ],
    timeline: [
      { step: "Week 1–2", detail: "Scope, architecture and clickable prototype" },
      { step: "Month 1–4", detail: "Build in two-week increments with a demo at the end of each" },
      { step: "Launch", detail: "Staged rollout, monitoring, and a support plan" },
    ],
    proofSlug: "pknail",
    proofLine: "PKNail 2.0: site scans become native Revit models inside Revit 2026, with no hand tracing.",
    priceSignal: "Fixed milestones, priced after a two-week scoping phase",
    cta: "Request a proposal",
    details: [
      {
        title: "When custom software is worth it",
        body: [
          "If a product on the market covers the job, buy it. Custom software earns its cost when a core process runs on exports, macros and workarounds, when two systems you depend on don't talk to each other, or when your product needs AI built in from the start.",
        ],
      },
      {
        title: "What we build",
        body: [
          "We build web, mobile and desktop applications, and the integrations that connect them to the systems you already run. Where it earns its place we add AI: computer vision for photos and scans, document extraction, or retrieval over your own files.",
        ],
      },
      {
        title: "What happens in the first two weeks",
        body: [
          "Scoping produces four things: a technical scope, an architecture diagram, a clickable prototype and a plan with fixed milestones. You can try the idea and see the cost of each stage before any production code is written.",
          "After that we build in two-week increments and show working software at the end of each one, so a wrong turn costs days rather than months.",
        ],
      },
      {
        title: "An example in production: PKNail 2.0",
        body: [
          "Turning a laser scan into a usable Revit model took 16 to 18 hours of redrawing per floor. We built an engine that extracts walls, openings and plan geometry from the scan, and a Revit 2026 add-in that writes them as native elements.",
          "The same floor now takes 45 minutes, which cuts manual drafting time per survey by 85%.",
        ],
        link: { label: "Read the PKNail 2.0 case study", href: "/work/pknail" },
      },
    ],
    faqs: [
      { q: "Do we own the code?", a: "Yes. You own the code and the infrastructure accounts. We work in your repositories from day one." },
      { q: "Can you take over an existing product?", a: "Yes. We start with a short technical review so you know what you're inheriting before we commit to a plan." },
      { q: "How is a custom software project priced?", a: "In fixed milestones, priced after a two-week scoping phase that produces the architecture, a clickable prototype and the milestone plan. You know the cost of each stage before it starts." },
      { q: "How long does a build take?", a: "Most builds run one to four months after scoping, in two-week increments with a working demo at the end of each. Launch is staged, with monitoring and a support plan." },
      { q: "Can you add AI to software we already have?", a: "Yes, where it earns its place: computer vision, document extraction and retrieval over your own data. PKNail 2.0 is an example, an AI engine that writes native Revit models from site scans." },
    ],
    metaTitle: "Custom Software & AI Product Development | Cognixlab, Boston",
    metaDescription: "Custom web, mobile and desktop software with AI built in where it pays off. Fixed milestones, your code, built by Cognixlab in Burlington, MA.",
  },
  {
    slug: "product-ux",
    name: "Product & UX Design",
    h1: "Product and UX design for SaaS and internal tools",
    short: "Your product works, but people still struggle with it. We find where and fix it.",
    problem: "Sign-ups don't activate, support tickets repeat the same question, and the team argues about the roadmap without data.",
    pain: [
      "Users drop off at the same step every week",
      "Features that exist but nobody finds",
      "A redesign planned on opinion rather than evidence",
    ],
    deliverables: [
      "UX review of your key flows with prioritized issues",
      "User interviews and behavior analysis",
      "Redesigned flows as a tested Figma prototype",
      "Design system your developers can build from",
    ],
    timeline: [
      { step: "Week 1", detail: "UX review and analytics read-out" },
      { step: "Week 2–4", detail: "Research, redesign and prototype testing" },
      { step: "Week 5+", detail: "Design system and build support" },
    ],
    proofSlug: "auto-inspect",
    proofLine: "Auto Inspect: guided photo capture that non-technical agents complete without training.",
    priceSignal: "Scoped per product after a free UX review call",
    cta: "Book a UX review",
    details: [
      {
        title: "What we look for in a UX review",
        body: [
          "We walk through your key flows the way a new user would and compare that with your analytics. The aim is to find the step where people drop off, the features nobody finds, and the screens that generate support tickets. You get a prioritized list, so the team can fix the costly issues first.",
        ],
      },
      {
        title: "From evidence to a tested design",
        body: [
          "User interviews and behavior data tell us why a step fails. We redesign that flow as a Figma prototype and test it before your developers build anything. The approved screens become a design system, so new features stay consistent after we leave.",
        ],
      },
      {
        title: "An example: guided capture in Auto Inspect",
        body: [
          "Inspection photos kept failing on angle, lighting and missing views. We designed a capture flow that tells the person which angle to shoot and rejects an unusable photo on the spot. Non-technical field agents now complete inspections without training.",
        ],
        link: { label: "Read the Auto Inspect case study", href: "/work/auto-inspect" },
      },
      {
        title: "What we have designed",
        body: [
          "Our design work covers SaaS workspaces, mobile apps, landing pages and live websites. Each project page says what we did and whether the product is live, and design samples are labeled as samples.",
        ],
        link: { label: "See our product design projects", href: "/work" },
      },
    ],
    faqs: [
      { q: "Do you only design, or build too?", a: "Both. Our designers and engineers work in the same team, so what we design is what ships." },
      { q: "What does a UX review include?", a: "A review of your key flows with prioritized issues and an analytics read-out, delivered in the first week. From there we can run user interviews, redesign the flows and test them as a Figma prototype." },
      { q: "How long does a redesign take?", a: "Research, redesign and prototype testing usually take two to four weeks after the review. A design system your developers can build from follows from week five." },
      { q: "How is product design priced?", a: "Per product, after a free UX review call. Past engagements have run from three weeks for a single landing page to eleven months for a full SaaS workspace." },
    ],
    metaTitle: "Product & UX Design for SaaS and Internal Tools | Cognixlab",
    metaDescription: "UX reviews, research and product design that improve adoption of software people already pay for. Cognixlab, Burlington, MA.",
  },
  {
    slug: "seo-digital-marketing",
    name: "SEO & Digital Marketing",
    h1: "SEO and digital marketing for growing companies in Boston",
    short: "Get found on Google, Maps, AI answers and social media, then turn that attention into enquiries.",
    problem: "You're good at what you do, but competitors with weaker work show up first when buyers search, scroll or ask an AI.",
    pain: [
      "High-intent searches go to competitors",
      "Weak Google Maps presence in your area",
      "Not mentioned when buyers ask ChatGPT or Google's AI Overview",
      "Social posts that get likes but no enquiries",
    ],
    deliverables: [
      "Technical SEO audit and fixes",
      "Search intent map and content plan",
      "Local SEO and Google Business Profile optimization",
      "Content written for buyers and AI answer engines",
      "Social media content planned around what your buyers search for",
      "Landing pages built to turn visits into enquiries",
      "Monthly reporting tied to leads, not rankings alone",
    ],
    timeline: [
      { step: "Month 1", detail: "Visibility audit, technical fixes and a search intent map" },
      { step: "Month 2–4", detail: "Content, local SEO, social content and authority building" },
      { step: "Ongoing", detail: "Monthly reporting tied to enquiries, and iteration" },
    ],
    proofSlug: "dr-kibria-seo",
    proofLine: "Dr. Kibria: 150%+ organic traffic and page one for 10+ high-intent keywords in four months.",
    priceSignal: "Visibility check free · Monthly programs scoped per market",
    cta: "Get a visibility check",
    details: [
      {
        title: "What SEO and digital marketing covers",
        body: [
          "Buyers now look in several places before they get in touch: Google search, Google Maps, AI answers and social feeds. We plan these as one program instead of four separate campaigns, because the same things win in all of them: clear pages, real expertise, consistent business details and content that answers the question someone is actually asking.",
          "The website is the base. If it is slow, unclear or missing the pages buyers look for, every other channel sends people to a dead end, so that is where we start.",
        ],
      },
      {
        title: "Search: Google, Maps and AI answers",
        body: [
          "We begin with a technical audit and a map of what your buyers search for. That map decides which pages to rewrite, which to add and which technical problems to fix first.",
          "For local businesses we complete and optimize the Google Business Profile, keep the name, address and phone number consistent across the web, and connect the profile to the right pages. We also track Google's AI Overview and assistants such as ChatGPT next to rankings. Nobody can guarantee a mention there, and we don't claim to.",
        ],
      },
      {
        title: "Social media that answers searches",
        body: [
          "Many people search inside Facebook and Instagram, not only Google. We plan social content around those searches: what people type, where they are and what they want to see before they message you.",
          "For PHC Aesthetic & Derma Care we used treatment-led, location-focused posts, doctor-led videos and live sessions, and the clinic now appears in Facebook searches for specific treatments in its area.",
        ],
        link: { label: "Read the PHC Aesthetic project", href: "/work/phc-aesthetic" },
      },
      {
        title: "Turning visits into enquiries",
        body: [
          "Traffic only matters when it turns into enquiries. We design and build landing pages for specific offers and searches, and we report monthly on leads and enquiries rather than rankings alone.",
        ],
        link: { label: "See landing pages we have designed", href: "/work/landing-pages" },
      },
      {
        title: "An example: Dr. Kibria",
        body: [
          "A consultant surgeon with 38+ years of experience had a strong reputation offline but didn't rank for the searches that bring patients. We fixed technical issues, restructured the service pages around patient intent, optimized Maps and earned medical backlinks.",
          "In four months organic traffic grew 150%+, 10+ high-intent keywords reached page one, and the practice received 45+ extra appointment requests a month.",
        ],
        link: { label: "Read the Dr. Kibria case study", href: "/work/dr-kibria-seo" },
      },
      {
        title: "Who it is for",
        body: [
          "Growing companies and practices in Boston, New York and beyond that win business when people find them by search, on the map or in their feed. Our strongest measured results so far are with healthcare practices, where trust and local visibility decide who gets the call.",
        ],
        link: { label: "How we work with healthcare practices", href: "/industries/healthcare-practices" },
      },
    ],
    faqs: [
      { q: "What does SEO and digital marketing include?", a: "Technical SEO, local search and the Google Business Profile, content for buyers and AI answers, social media content and landing pages, planned as one program and measured by enquiries." },
      { q: "Is SEO still worth it with AI search?", a: "Yes. AI answer engines draw on the same signals: clear pages, real expertise and consistent business data. We optimize for both." },
      { q: "How long until we see results?", a: "Month one is the audit, technical fixes and a search intent map. Content, local SEO, social content and authority work follow in months two to four. For Dr. Kibria, a consultant surgeon, that produced 150%+ organic traffic growth and page one for 10+ keywords in four months." },
      { q: "Do you handle Google Maps and the Business Profile?", a: "Yes. Local SEO and Google Business Profile optimization are part of every program for local businesses, because most buyers compare options on Maps before they call." },
      { q: "Can this work alongside your automation work?", a: "Yes. Marketing brings enquiries in; automation makes sure none of them wait. For example, new leads from web forms and social messages can go straight into your CRM with a follow-up started." },
      { q: "How do you report progress?", a: "Monthly, tied to leads and enquiries rather than rankings alone. Rankings and AI Overview mentions are tracked, but they are a means, not the goal." },
    ],
    metaTitle: "SEO & Digital Marketing Services in Boston | Cognixlab",
    metaDescription: "SEO, local search, AI answers, social content and landing pages for growing companies in Boston and New York. Measured by enquiries, not rankings.",
  },
];

/** The services the site leads with; any add-on is listed separately below them. */
export const coreServices = services.filter((s) => !s.addon);
export const addonServices = services.filter((s) => s.addon);

export type Industry = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  problems: string[];
  proofSlugs: string[];
  /** Services this industry usually buys, by slug: linked from the page. */
  serviceSlugs: string[];
  details: Detail[];
  faqs: { q: string; a: string }[];
  /** Text of the link to this page from the home page: names the destination, unlike "See how we help". */
  linkText: string;
  /** Search phrase for this industry: leads the page H1 as its kicker line, above the industry name. */
  h1: string;
  metaTitle: string;
  metaDescription: string;
};

export const industries: Industry[] = [
  {
    slug: "insurance-inspections",
    name: "Insurance & inspections",
    short: "Claims and inspection teams buried in photos, forms and back-and-forth.",
    intro: "Inspections and claims run on evidence. When that evidence is scattered across phones, email and PDFs, every claim takes longer and fraud gets easier.",
    problems: [
      "Inconsistent photo evidence from field agents",
      "Manual damage review and report writing",
      "Delays and disputes from unclear documentation",
    ],
    proofSlugs: ["auto-inspect"],
    serviceSlugs: ["ai-automation", "custom-software"],
    details: [
      {
        title: "How an automated inspection works",
        body: [
          "The person at the vehicle opens the capture flow on a phone and is guided through four photos. Each photo is checked for angle, light and sharpness while they are still standing there, so nobody has to go back for a missing view.",
          "AI then detects and classifies the damage, marks it on the images and builds a time-stamped PDF report. A reviewer works from finished evidence instead of a folder of loose photos.",
        ],
      },
      {
        title: "What changed at Auto Inspect",
        body: [
          "Report time fell from 45 minutes to 1 minute 47 seconds. The platform now handles 2,400+ reports a month and saves 140+ hours a week across field adjusters and claims review.",
        ],
        link: { label: "Read the Auto Inspect case study", href: "/work/auto-inspect" },
      },
      {
        title: "Beyond vehicle inspections",
        body: [
          "The same approach fits other evidence-heavy steps: document intake, data entry between claims and policy systems, follow-ups for missing information, and recurring reports. We look at which of these costs you most before recommending one.",
        ],
        link: { label: "How our AI workflow automation service works", href: "/services/ai-automation" },
      },
      {
        title: "Where to start",
        body: [
          "A Workflow Assessment takes about two weeks at a fixed $4,500. It maps your inspection-to-claim process, prices each manual step and includes a working proof of concept on your own data. A pilot that automates one workflow starts from $12,000 and takes four to six weeks.",
        ],
        link: { label: "Compare the engagement stages and prices", href: "/pricing" },
      },
    ],
    faqs: [
      { q: "What does Auto Inspect do?", a: "It guides a field agent or policyholder through four phone photos of a vehicle, checks the photos for quality, detects and annotates damage with AI, and issues a time-stamped PDF report in about 1 minute 47 seconds, down from 45 minutes of manual drafting. It handles 2,400+ reports a month." },
      { q: "Can non-technical field agents use it?", a: "Yes. The capture flow tells people which angle to shoot and rejects unusable photos on the spot, so agents complete inspections without training." },
      { q: "How do you deal with edited or reused photos?", a: "Every report is time-stamped and the photo metadata is validated, which makes the evidence tamper-evident and cuts disputes over what the vehicle looked like." },
      { q: "Can you automate our claims workflow, not just inspections?", a: "Usually. We start with a Workflow Assessment that maps the inspection-to-claim process, prices each manual step and tells you which ones are worth automating first." },
    ],
    linkText: "Automation for insurance inspections",
    h1: "AI vehicle inspection and claims automation for insurers",
    metaTitle: "AI Inspection & Claims Automation for Insurers | Cognixlab",
    metaDescription: "Guided photo capture, AI damage detection and automated inspection reports for insurers and inspection teams. Built and live: Auto Inspect, 1:47 per report.",
  },
  {
    slug: "architecture-construction",
    name: "Architecture, engineering & construction",
    short: "Firms that turn site scans and drawings into models by hand.",
    intro: "Getting from a site scan to a usable model is still mostly manual. We build tools that move that work into software your team already uses.",
    problems: [
      "Point clouds redrawn by hand in Revit",
      "Hours lost between survey and design",
      "Disconnected tools between site and office",
    ],
    proofSlugs: ["pknail"],
    serviceSlugs: ["custom-software", "ai-automation"],
    details: [
      {
        title: "How scan-to-BIM automation works",
        body: [
          "A laser scanner records a building as millions of points. Traditionally a modeler opens that point cloud in Revit and redraws each wall over it. Our engine reads the cloud, extracts the walls, openings and plan geometry, and writes them into Revit as native elements.",
          "Because it runs as an add-in inside Revit 2026, modelers stay in the tool they already use and can edit the result like any other model.",
        ],
      },
      {
        title: "What changed with PKNail 2.0",
        body: [
          "Scan-to-model time per floor fell from 18 hours to 45 minutes, and manual drafting time per site survey dropped by 85%. Extraction was tuned against ground-truth scans to 99%+ geometric accuracy.",
        ],
        link: { label: "Read the PKNail 2.0 case study", href: "/work/pknail" },
      },
      {
        title: "Connecting the site and the office",
        body: [
          "Modeling is only one gap. Survey files, drawings, field notes and project data often live in separate tools, and someone re-enters them by hand. We build the integrations that move that information through each tool's API, and custom software where no product fits.",
        ],
        link: { label: "How our custom software service works", href: "/services/custom-software" },
      },
      {
        title: "Where to start",
        body: [
          "Bring one process that costs your team hours every week. If it needs a build, a two-week scoping phase produces the architecture, a clickable prototype and fixed milestones, so you know the cost of each stage before it starts.",
        ],
        link: { label: "Compare the engagement stages and prices", href: "/pricing" },
      },
    ],
    faqs: [
      { q: "What is scan-to-BIM automation?", a: "Software that reads a laser scan of a building, extracts walls, openings and plan geometry, and writes the model for you instead of a modeler tracing the point cloud by hand. PKNail 2.0 cuts that from about 18 hours per floor to 45 minutes." },
      { q: "Does it work inside Revit?", a: "Yes. PKNail 2.0 runs as a Revit 2026 add-in and creates native Revit elements, not imported reference geometry, so the model is ready to design on." },
      { q: "How accurate is the generated model?", a: "We tuned the extraction against ground-truth scans to 99%+ geometric accuracy. Modelers still review the result, but they review instead of redraw." },
      { q: "Can you connect our field and office tools as well?", a: "Yes. Custom integrations between survey, design and project tools are standard custom software work for us, built through each tool's API." },
    ],
    linkText: "Automation for architecture and construction firms",
    h1: "Scan-to-BIM automation and workflow software for AEC firms",
    metaTitle: "Scan-to-BIM & Custom Software for AEC Firms | Cognixlab",
    metaDescription: "Software that turns site scans into native Revit models and connects field and office tools for architecture, engineering and construction firms.",
  },
  {
    slug: "healthcare-practices",
    name: "Healthcare practices",
    short: "Clinics and specialists who need patients to find and trust them.",
    intro: "Patients search, compare and decide online before they call. Our healthcare work so far is visibility: making sure practices show up clearly, with real credentials, on Google, Maps and AI answers.",
    problems: [
      "Invisible for high-intent local searches",
      "Weak Google Maps presence",
      "Credentials that don't come through online",
    ],
    proofSlugs: ["dr-kibria-seo", "phc-aesthetic"],
    serviceSlugs: ["seo-digital-marketing"],
    details: [
      {
        title: "How patients find a practice",
        body: [
          "A patient usually starts with a symptom, a treatment or a specialist near them. They compare a few names on Google and Maps, look for credentials, and only then call. If your pages don't answer that search, the decision is made before you hear from them.",
        ],
      },
      {
        title: "What we do about it",
        body: [
          "We audit the website, map the searches that matter for your specialty and restructure service pages around them. We then improve the Google Business Profile, make qualifications easy to see and publish content written for patients, with medical accuracy in mind.",
        ],
        link: { label: "How our SEO and digital marketing service works", href: "/services/seo-digital-marketing" },
      },
      {
        title: "What changed for Dr. Kibria",
        body: [
          "In four months, a consultant general, vascular and laparoscopic surgeon gained 150%+ organic traffic, page-one positions for 10+ high-intent keywords and 45+ extra appointment requests a month.",
        ],
        link: { label: "Read the Dr. Kibria case study", href: "/work/dr-kibria-seo" },
      },
      {
        title: "When patients search on social media",
        body: [
          "Some patients look for treatments on Facebook rather than Google. For PHC Aesthetic & Derma Care we used treatment-led, location-focused posts, doctor-led videos and live sessions, and the clinic now appears in Facebook searches for specific treatments in its area.",
        ],
        link: { label: "Read the PHC Aesthetic project", href: "/work/phc-aesthetic" },
      },
    ],
    faqs: [
      { q: "What results have you delivered for a practice?", a: "For Dr. Kibria, a consultant general, vascular and laparoscopic surgeon, four months of work produced 150%+ organic traffic growth, page one on Google for 10+ high-intent keywords and 45+ extra appointment requests each month." },
      { q: "Do you work on Google Maps?", a: "Yes. Google Business Profile optimization and local SEO are core to the work, because patients compare practices on Maps before they call." },
      { q: "What about social media search?", a: "Where patients search there, yes. For PHC Aesthetic & Derma Care we built treatment-led, location-focused Facebook content that now appears for searches such as PRP treatment in Banani." },
      { q: "Will our practice show up in AI answers like ChatGPT?", a: "AI answer engines draw on the same signals as search: clear service pages, visible credentials and consistent practice details across the web. We build those, then track AI Overview mentions alongside rankings." },
    ],
    linkText: "SEO for healthcare practices",
    h1: "Patient acquisition SEO for healthcare practices",
    metaTitle: "Patient Acquisition SEO for Healthcare Practices | Cognixlab",
    metaDescription: "Google, Maps and AI-answer visibility for clinics and specialists. Proof: page one and 150%+ organic growth for a consultant surgeon in four months.",
  },
];

/**
 * How a case study's cover is staged (rendered by CaseVisual with the Stageshow kit).
 * phones: real app screens in iPhone frames; window: SaaS screens in an app window;
 * pages: long pages scrolling in browser windows (landing pages, live sites).
 */
export type Visual =
  | { kind: "phones"; screens: string[]; ground: string; dark?: boolean }
  | { kind: "window"; screens: string[]; ground: string; title: string }
  | { kind: "pages"; ground: string; pages: { src: string; title?: string; url?: string; reach?: number; h: number }[] }
  | { kind: "phc"; ground: string; media: { prp: string; care: string; live: string; protocol: string } }
  | { kind: "pknail"; ground: string }
  | { kind: "kibria"; ground: string }
  | { kind: "jvs"; ground: string; screens: string[] };

/** One design in a collection. `h` is the full-page screenshot height at 1280 px wide (drives the hover scroll). */
export type CollectionItem = { name: string; category: string; timeline?: string; src: string; h: number; url?: string };

export type CaseStudy = {
  slug: string;
  oldSlug?: string;
  client: string;
  title: string;
  headline: string;
  industry: string;
  service: "AI & Software" | "Product & UX" | "SEO & Digital Marketing";
  status: string;
  timeline?: string;
  cover: string;
  coverAlt: string;
  visual?: Visual;
  /** A body of separate designs (landing pages, shipped sites) shown as a gallery instead of a write-up. */
  collection?: { kind: "designs" | "sites"; items: CollectionItem[] };
  metric?: { value: string; label: string };
  flagship?: boolean;
  sample?: boolean;
  summary: string;
  challenge: string;
  phases: { phase: "Assess" | "Architect" | "Implement" | "Optimize"; text: string }[];
  results: { value: string; label: string; note?: string }[];
  gallery: { src: string; alt: string; wide?: boolean }[];
  quote?: { text: string; name: string; title: string };
  /** Search title. Defaults to "<title>: <industry> project". */
  metaTitle?: string;
  metaDescription: string;
};

export const cases: CaseStudy[] = [
  {
    slug: "aixaiot",
    client: "SenTekse LLC",
    title: "AIxAIoT",
    headline: "A website that makes on-premises AI infrastructure clear enough to scope",
    industry: "Edge AI infrastructure",
    service: "Product & UX",
    status: "Designed and built",
    cover: "/img/work/p/aixaiot/cover.webp",
    coverAlt: "AIxAIoT website pages: overview with an isometric edge data center, the framework and the premises domains",
    visual: { kind: "pages", ground: "#17160f", pages: [{ src: "/img/work/p/aixaiot/home.webp", title: "AIxAIoT", h: 4600 }, { src: "/img/work/p/aixaiot/framework.webp", title: "Framework", h: 4600 }, { src: "/img/work/p/aixaiot/domains.webp", title: "Domains", h: 4600 }] },
    metric: { value: "10 layers", label: "of standards in one interactive explorer" },
    flagship: true,
    summary: "AIxAIoT is SenTekse's framework for running AI on infrastructure a business owns, from room sensors to a complete edge data center in one locked cabinet. We designed and built the site that explains it, with interactive diagrams, worked sizing examples and a blog the client can publish to.",
    challenge: "The subject is dense: cabling standards, power, cooling, networking and AI workloads in one argument. The site had to stay exact enough for engineers and still show a business owner what they would own, how much space it takes and where to start.",
    phases: [
      { phase: "Assess", text: "Worked from SenTekse's technical overview to find the questions a buyer asks first: why own the hardware, what goes in the room and how it is sized." },
      { phase: "Architect", text: "Split the argument into an overview, the framework, premises domains and worked examples, so each page answers one question. Explored several design directions before settling on one." },
      { phase: "Implement", text: "Built the site in Next.js with isometric drawings, a ten-layer stack explorer and animated sizing figures. The drawings render on the server, so they show without JavaScript." },
      { phase: "Optimize", text: "Added a control loop simulator, a product section for SenTekse Connect and a browser-based blog editor with a written guide, so the client can write and publish posts." },
    ],
    results: [
      { value: "10 layers", label: "of standards in one interactive stack explorer" },
      { value: "10 answers", label: "take a buyer from intake to a sized build" },
      { value: "Own editor", label: "for the client to write and publish blog posts" },
    ],
    gallery: [
      { src: "/img/work/p/aixaiot/board-pages.webp", alt: "Four AIxAIoT pages side by side: overview, framework, domains and worked examples", wide: true },
      { src: "/img/work/p/aixaiot/board-components.webp", alt: "AIxAIoT design details: standards stack, premises domains, single rack data center, network switches, blog and control loop simulator", wide: true },
      { src: "/img/work/p/aixaiot/board-mobile.webp", alt: "Five AIxAIoT pages on mobile: overview, framework, domains, examples and SenTekse Connect", wide: true },
    ],
    metaTitle: "AIxAIoT: Edge AI Infrastructure Website | Cognixlab",
    metaDescription: "AIxAIoT project: website design and build for SenTekse's edge AI infrastructure framework, with an interactive standards stack and worked sizing examples.",
  },
  {
    slug: "hr-pivot-works",
    client: "HR Pivot Works",
    title: "HR Pivot Works",
    headline: "An advisory website that turns AI anxiety into three clear ways to start",
    industry: "Professional services",
    service: "Product & UX",
    status: "Live",
    cover: "/img/work/p/hr-pivot-works/cover.webp",
    coverAlt: "HR Pivot Works website pages: home with an isometric workplace, services and the six-step approach",
    visual: { kind: "pages", ground: "#01274e", pages: [{ src: "/img/work/p/hr-pivot-works/home.webp", url: "hrpivotworks.com", h: 4600 }, { src: "/img/work/p/hr-pivot-works/services.webp", url: "hrpivotworks.com/services", h: 4600 }, { src: "/img/work/p/hr-pivot-works/how-i-work.webp", url: "hrpivotworks.com/how-i-work", h: 4600 }] },
    metric: { value: "3 paths", label: "so founders can start where they are" },
    flagship: true,
    summary: "HR Pivot Works is Prue Sinclair's independent advisory for founders and CEOs bringing AI into their teams. We redesigned the WordPress site as a fast Next.js site, with its own isometric illustrations, a clear service structure and an article studio.",
    challenge: "AI and people decisions are sensitive, and the visitor is often a founder without an in-house HR team. The site had to be direct about the risk of waiting, stay human in tone and lead to one confidential conversation, without losing the old site's links.",
    phases: [
      { phase: "Assess", text: "Reviewed the existing site, its content and every address that needed to keep working after the move." },
      { phase: "Architect", text: "Organized the offer into three paths, seven services and a six-step approach, with one main action throughout: book a conversation." },
      { phase: "Implement", text: "Designed and built the site with custom isometric scenes, a navy and teal system drawn from the brand, and motion that switches off for people who prefer less of it." },
      { phase: "Optimize", text: "Refined the copy with Prue, redirected the old WordPress addresses, added structured data and link previews, and set up Sanity Studio for writing articles." },
    ],
    results: [
      { value: "3 paths", label: "assessment, culture preservation or workforce transition" },
      { value: "7 services", label: "each with its own page and next step" },
      { value: "22 redirects", label: "carry old WordPress links to their new pages" },
    ],
    gallery: [
      { src: "/img/work/p/hr-pivot-works/board-pages.webp", alt: "HR Pivot Works pages side by side: home, services, how I work and client testimonials", wide: true },
      { src: "/img/work/p/hr-pivot-works/board-components.webp", alt: "HR Pivot Works design details: three paths, six steps, service cards, contact form, articles and call to action", wide: true },
      { src: "/img/work/p/hr-pivot-works/board-mobile.webp", alt: "Five HR Pivot Works pages on mobile: home, services, how I work, about and articles", wide: true },
    ],
    metaTitle: "HR Pivot Works: Advisory Website Redesign | Cognixlab",
    metaDescription: "HR Pivot Works project: a WordPress to Next.js redesign for an AI and people advisory, with three clear paths, custom illustration and an article studio.",
  },
  {
    slug: "auto-inspect",
    oldSlug: "auto-inspect",
    client: "Auto Inspect",
    title: "Auto Inspect",
    headline: "Vehicle inspection reports in under two minutes, from four phone photos",
    industry: "Insurance & inspections",
    service: "AI & Software",
    status: "Live",
    cover: "/img/work/auto-inspect-cover.webp",
    coverAlt: "Auto Inspect app screens showing vehicle details and AI photo analysis",
    visual: { kind: "phones", ground: "#1b1c1e", dark: true, screens: ["/img/work/p/auto-inspect/s1.webp", "/img/work/p/auto-inspect/s2.webp", "/img/work/p/auto-inspect/s3.webp", "/img/work/p/auto-inspect/s4.webp", "/img/work/p/auto-inspect/s5.webp", "/img/work/p/auto-inspect/s6.webp"] },
    metric: { value: "1:47", label: "per report, down from 45 min manual drafting" },
    flagship: true,
    summary: "An AI inspection platform that lets insurers verify a vehicle's condition from guided phone photos, detect and annotate damage, and issue a tamper-evident report in under two minutes—handling 2,400+ reports monthly and saving 140+ hours weekly.",
    challenge: "Vehicle inspections previously took 45 minutes per report, relying on manual judgment, inconsistent photos and fragmented tools. Insurers faced slow approvals, disputes and fraud risk because the evidence was unclear or easy to manipulate.",
    phases: [
      { phase: "Assess", text: "Mapped the inspection-to-claim workflow and where evidence quality broke down: angles, lighting, missing views and edited photos." },
      { phase: "Architect", text: "Designed a five-stage pipeline: guided capture, quality checks, damage detection, annotation and report generation, with two assessment modes." },
      { phase: "Implement", text: "Built a mobile-first guided capture flow, AI damage detection and classification, and time-stamped reports with metadata validation." },
      { phase: "Optimize", text: "Tuned capture guidance and detection on real inspections so non-technical users get consistent results." },
    ],
    results: [
      { value: "45m → 1:47", label: "time per inspection report, down from 45 min manual drafting" },
      { value: "2,400+", label: "automated inspection reports processed each month" },
      { value: "140+ hrs", label: "saved each week across field adjusters & claims review" },
    ],
    gallery: [
      { src: "/img/work/auto-inspect-screens.webp", alt: "Auto Inspect screens: welcome, vehicle details, guided capture and policy activation", wide: true },
      { src: "/img/work/auto-inspect-trips.webp", alt: "Auto Inspect trip map and road rewards screens" },
      { src: "/img/work/auto-inspect-field.webp", alt: "Inspector photographing a vehicle interior" },
    ],
    metaTitle: "Auto Inspect: AI Vehicle Inspection Case Study | Cognixlab",
    metaDescription: "Auto Inspect project: AI vehicle inspection reducing report time from 45 min to 1:47, saving 140+ hrs/week across 2,400+ monthly reports.",
  },
  {
    slug: "pknail",
    client: "PKNail",
    title: "PKNail 2.0",
    headline: "From site scan to native Revit model, without tracing by hand",
    industry: "Architecture, engineering & construction",
    service: "AI & Software",
    status: "Live in Revit 2026",
    cover: "/img/work/pknail-cover.webp",
    coverAlt: "PKNail 2.0 inside Revit 2026 converting a building laser scan point cloud into native editable Revit wall and opening elements",
    visual: { kind: "pknail", ground: "#12161b" },
    metric: { value: "18h → 45m", label: "scan-to-model time, native Revit elements with no hand tracing" },
    flagship: true,
    summary: "An engine that takes a site scan, extracts walls, openings and plan geometry with AI, and produces a native Revit model instead of a traced reference—cutting scan-to-model time from 18 hours to 45 minutes.",
    challenge: "Turning a laser scan into a usable Revit model previously required 16 to 18 hours of slow, manual redrawing per floor. Every hour spent tracing a point cloud was an hour not spent on design.",
    phases: [
      { phase: "Assess", text: "Studied how modelers move from survey data to Revit and which steps were pure redrawing." },
      { phase: "Architect", text: "Defined a scan → AI extraction → native model pipeline that runs inside the tool modelers already use." },
      { phase: "Implement", text: "Built the extraction engine and the Revit 2026 add-in that writes native elements." },
      { phase: "Optimize", text: "Tuned extraction models against ground-truth scans to achieve a 45-minute turnaround with 99%+ geometric accuracy." },
    ],
    results: [
      { value: "18h → 45m", label: "scan-to-model time per floor, down from 18 hours hand tracing" },
      { value: "85%", label: "reduction in manual drafting time per site survey" },
      { value: "Native", label: "Revit 2026 elements, not imported reference geometry" },
    ],
    gallery: [
      { src: "/img/work/p/pknail/board-pipeline.webp", alt: "PKNail 2.0 three-stage pipeline: raw LiDAR point cloud, AI geometry extraction and native Revit 2026 floor plan", wide: true },
      { src: "/img/work/p/pknail/board-revit-addin.webp", alt: "PKNail 2.0 Revit 2026 add-in showing a selected native wall assembly and editable Revit element properties" },
      { src: "/img/work/p/pknail/board-turnaround.webp", alt: "Scan-to-model turnaround comparison: 18 hours of manual point-cloud tracing reduced to 45 minutes with PKNail 2.0" },
    ],
    metaTitle: "PKNail 2.0: AI Scan-to-Revit Software Case Study | Cognixlab",
    metaDescription: "PKNail 2.0 project: an AI scan-to-Revit engine that converts point clouds into native Revit models in 45 minutes instead of 18 hours. Revit 2026 add-in live.",
  },
  {
    slug: "drive",
    client: "Drive",
    title: "Drive",
    headline: "A project management workspace that gives executives the overview and teams the detail",
    industry: "B2B SaaS",
    service: "Product & UX",
    status: "Product design",
    timeline: "11 months",
    cover: "",
    coverAlt: "Drive dashboard with critical tasks, reminders, agenda and active mandates",
    visual: { kind: "window", ground: "#dfe8e1", title: "Drive", screens: ["/img/work/p/drive/s1.webp", "/img/work/p/drive/s2.webp", "/img/work/p/drive/s3.webp", "/img/work/p/drive/s4.webp", "/img/work/p/drive/s5.webp"] },
    metric: { value: "11 months", label: "design engagement" },
    summary: "Drive centralises task tracking, timeline views and resource allocation for high-growth SaaS teams in one workspace, built on Material UI so it feels familiar from the first session.",
    challenge: "Work was spread across chat threads, spreadsheets and calendars. Leaders had no single overview, and deadlines slipped because nobody could see what was at risk.",
    phases: [
      { phase: "Assess", text: "Mapped where communication fragmented and what an executive needs to see in the first ten seconds of a session." },
      { phase: "Architect", text: "Chose Material UI as the foundation so dense tables, filters and agendas behave the way people already expect." },
      { phase: "Implement", text: "Designed the home view around critical tasks and reminders, with mandates, activities, companies and people one click away." },
    ],
    results: [
      { value: "11 months", label: "design engagement" },
      { value: "Material UI", label: "design system foundation" },
      { value: "5 core views", label: "home, prospects, imports, lists and detail" },
    ],
    gallery: [
      { src: "/img/work/p/drive/s2.webp", alt: "Drive data import flow", wide: true },
      { src: "/img/work/p/drive/s3.webp", alt: "Drive prospects table with status tags", wide: true },
    ],
    metaDescription: "Drive: product design for a project management SaaS workspace on Material UI, by Cognixlab.",
  },
  {
    slug: "revexia",
    client: "Revexia",
    title: "Revexia",
    headline: "An operations dashboard that surfaces the few numbers that matter from a firehose of data",
    industry: "B2B SaaS",
    service: "Product & UX",
    status: "Product design",
    timeline: "5 months",
    cover: "",
    coverAlt: "Revexia dashboard with revenue, conversion, AI predictions and active offers",
    visual: { kind: "window", ground: "#0e1533", title: "Revexia", screens: ["/img/work/p/revexia/s1.webp", "/img/work/p/revexia/s2.webp", "/img/work/p/revexia/s3.webp", "/img/work/p/revexia/s4.webp"] },
    metric: { value: "5 months", label: "design engagement" },
    summary: "Revexia helps businesses monitor and scale their digital operations: revenue, segments, offers and automations in one dark, focused interface built on a custom design system.",
    challenge: "The platform had to surface critical insight from large data streams without overwhelming the people acting on it.",
    phases: [
      { phase: "Assess", text: "Identified the handful of signals each role acts on daily and what could move behind a click." },
      { phase: "Architect", text: "Built a bespoke component system around clarity and speed: metric tiles, one primary chart, offers as cards." },
      { phase: "Implement", text: "Designed the dashboard, segmentation hub and offer engine so every screen leads to one next action." },
    ],
    results: [
      { value: "5 months", label: "design engagement" },
      { value: "Custom UI", label: "bespoke design system" },
      { value: "4 core views", label: "dashboard, segments, offers and automations" },
    ],
    gallery: [
      { src: "/img/work/p/revexia/s2.webp", alt: "Revexia segmentation hub", wide: true },
      { src: "/img/work/p/revexia/s4.webp", alt: "Revexia offer intelligence engine", wide: true },
    ],
    metaDescription: "Revexia: product design for a SaaS operations and revenue dashboard with a custom design system, by Cognixlab.",
  },
  {
    slug: "flowcite",
    client: "Flowcite",
    title: "Flowcite",
    headline: "A research workspace where sources, citations and drafts live in one place",
    industry: "Productivity SaaS",
    service: "Product & UX",
    status: "Product design",
    timeline: "5 months",
    cover: "",
    coverAlt: "Flowcite library with research documents, citations and collaborators",
    visual: { kind: "window", ground: "#cdeae9", title: "Flowcite", screens: ["/img/work/p/flowcite/s1.webp", "/img/work/p/flowcite/s2.webp", "/img/work/p/flowcite/s3.webp", "/img/work/p/flowcite/s4.webp"] },
    metric: { value: "5 months", label: "design engagement" },
    summary: "Flowcite streamlines research workflows, citation management and collaborative writing for academic and professional teams, on a fully custom design system.",
    challenge: "Research pipelines are complex. The interface had to hold rich document previews, citation tagging and collaboration without overwhelming people who just want to write.",
    phases: [
      { phase: "Assess", text: "Followed how teams move from discovery to publication and where sources and citations get lost." },
      { phase: "Architect", text: "Designed a custom system for document cards, smart tags and multi-tab work." },
      { phase: "Implement", text: "Designed the library, search, project moves and plans so the writing space stays calm and distraction-free." },
    ],
    results: [
      { value: "5 months", label: "design engagement" },
      { value: "Custom UI", label: "design system built for documents" },
      { value: "4 core flows", label: "library, search, plans and project moves" },
    ],
    gallery: [
      { src: "/img/work/p/flowcite/s2.webp", alt: "Flowcite advanced search", wide: true },
      { src: "/img/work/p/flowcite/s3.webp", alt: "Flowcite plans and upgrade", wide: true },
    ],
    metaDescription: "Flowcite: product design for a research and citation management SaaS, by Cognixlab.",
  },
  {
    slug: "dome",
    client: "DOME",
    title: "DOME",
    headline: "One console for enterprise operations: services, deployments and alerts",
    industry: "B2B SaaS",
    service: "Product & UX",
    status: "Product design",
    timeline: "6 months",
    cover: "",
    coverAlt: "DOME dashboard with project summary, services and deployments",
    visual: { kind: "window", ground: "#d5dcee", title: "DOME", screens: ["/img/work/p/dome/s1.webp", "/img/work/p/dome/s2.webp", "/img/work/p/dome/s3.webp"] },
    metric: { value: "6 months", label: "design engagement" },
    summary: "DOME centralises enterprise operations management under one interface, from onboarding to service health and analytics, built on a custom design system.",
    challenge: "Enormous data and workflow complexity, used by teams of very different technical levels. People had to always know where they are and what they can do next.",
    phases: [
      { phase: "Assess", text: "Mapped the jobs of admins, engineers and managers and the data each one needs first." },
      { phase: "Architect", text: "Set a strong spatial hierarchy and contextual navigation that scale from onboarding to analytics." },
      { phase: "Implement", text: "Designed the dashboard, service metrics and database setup with one consistent pattern library." },
    ],
    results: [
      { value: "6 months", label: "design engagement" },
      { value: "Custom UI", label: "scalable pattern library" },
      { value: "3 core views", label: "dashboard, service metrics and setup" },
    ],
    gallery: [
      { src: "/img/work/p/dome/s2.webp", alt: "DOME service metrics", wide: true },
      { src: "/img/work/p/dome/s3.webp", alt: "DOME add new database flow", wide: true },
    ],
    metaDescription: "DOME: product design for an enterprise operations SaaS console, by Cognixlab.",
  },
  {
    slug: "tms",
    client: "TMS",
    title: "TMS",
    headline: "A transport management app for parcels, drivers and deliveries on the move",
    industry: "Logistics & operations",
    service: "Product & UX",
    status: "Product design",
    timeline: "4 months",
    cover: "",
    coverAlt: "TMS app screens: parcel dashboard, delivery map and barcode upload",
    visual: { kind: "phones", ground: "#4a2fa3", screens: ["/img/work/p/tms/s1.webp", "/img/work/p/tms/s2.webp", "/img/work/p/tms/s3.webp", "/img/work/p/tms/s4.webp", "/img/work/p/tms/s5.webp", "/img/work/p/tms/s6.webp"] },
    metric: { value: "4 months", label: "design engagement" },
    summary: "TMS (Transport Management System) streamlines shipment tracking, driver assignment and proof of delivery for logistics teams, on a custom design system tuned for data density.",
    challenge: "Drivers and dispatchers work under time pressure. Shipment data had to be readable at a glance on a phone, with proof of delivery captured in a few taps.",
    phases: [
      { phase: "Assess", text: "Mapped the parcel lifecycle from pickup to delivery and where drivers lose time." },
      { phase: "Architect", text: "Designed a custom system for dense lists, status tags, maps and scanning." },
      { phase: "Implement", text: "Designed onboarding, the parcel dashboard, live tracking, barcode proof of delivery, chat and incident reports." },
    ],
    results: [
      { value: "4 months", label: "design engagement" },
      { value: "Custom UI", label: "system for dense operational data" },
      { value: "Parcel to proof", label: "pickup, tracking and delivery in one flow" },
    ],
    gallery: [
      { src: "/img/work/p/showcase/tms-1.webp", alt: "TMS sign up and verification", wide: true },
      { src: "/img/work/p/showcase/tms-2.webp", alt: "TMS parcels, tracking and delivery", wide: true },
    ],
    metaDescription: "TMS: mobile product design for a transport and parcel management app, by Cognixlab.",
  },
  {
    slug: "ldma",
    client: "Leih dir mein Auto",
    title: "Leih dir mein Auto",
    headline: "A car-sharing app for lending your car to friends and neighbours, safely",
    industry: "Mobility",
    service: "Product & UX",
    status: "Product design",
    timeline: "5 months",
    cover: "",
    coverAlt: "Leih dir mein Auto app screens: onboarding, community, car location and booking",
    visual: { kind: "phones", ground: "#1f6f74", screens: ["/img/work/p/ldma/s1.webp", "/img/work/p/ldma/s2.webp", "/img/work/p/ldma/s3.webp", "/img/work/p/ldma/s4.webp", "/img/work/p/ldma/s5.webp", "/img/work/p/ldma/s6.webp"] },
    metric: { value: "5 months", label: "design engagement" },
    summary: "Leih dir mein Auto (LDMA) lets people lend their car to friends, family and neighbours inside a private community: invites, bookings, trip checklists and the car's location in one app.",
    challenge: "Lending a car to someone you know is built on trust. The app had to make invites, booking dates and the hand-over checklist simple enough that nobody needs a phone call.",
    phases: [
      { phase: "Assess", text: "Mapped how people lend cars informally today and where it breaks: dates, keys, fuel and damage." },
      { phase: "Architect", text: "Designed a community model: owners invite friends, friends request dates, both see the trip status." },
      { phase: "Implement", text: "Designed onboarding, invitations, booking, trip checklists, car location and notifications." },
    ],
    results: [
      { value: "5 months", label: "design engagement" },
      { value: "Custom UI", label: "friendly, high-contrast system" },
      { value: "Invite to return", label: "the whole lending loop in one app" },
    ],
    gallery: [
      { src: "/img/work/p/showcase/ldma1.webp", alt: "LDMA onboarding and invitations", wide: true },
      { src: "/img/work/p/showcase/ldma2.webp", alt: "LDMA community, booking and trip", wide: true },
    ],
    metaDescription: "Leih dir mein Auto: mobile product design for a peer car-sharing community app, by Cognixlab.",
  },
  {
    slug: "studylity",
    client: "StudyLity",
    title: "StudyLity",
    headline: "A study planner that breaks big goals into small, trackable steps",
    industry: "Education",
    service: "Product & UX",
    status: "Product design",
    timeline: "3 months",
    cover: "",
    coverAlt: "StudyLity app screens: sign in, book list, goal selection and messages",
    visual: { kind: "phones", ground: "#1e5a55", screens: ["/img/work/p/studylity/s1.webp", "/img/work/p/studylity/s2.webp", "/img/work/p/studylity/s3.webp", "/img/work/p/studylity/s4.webp", "/img/work/p/studylity/s5.webp", "/img/work/p/studylity/s6.webp"] },
    metric: { value: "3 months", label: "design engagement" },
    summary: "StudyLity helps students manage study schedules, track progress and stay motivated, with goals broken into small tasks and a calm, distraction-free interface.",
    challenge: "Students get overwhelmed by large goals. The app had to add structure without adding cognitive load.",
    phases: [
      { phase: "Assess", text: "Looked at where study plans fall apart: vague goals, no feedback, too many tools." },
      { phase: "Architect", text: "Designed a goal-first structure with clear progress indicators and light gamification." },
      { phase: "Implement", text: "Designed sign-up, goal selection, reading lists, study records, messaging and notifications." },
    ],
    results: [
      { value: "3 months", label: "design engagement" },
      { value: "Custom UI", label: "calm, distraction-free system" },
      { value: "Goal to record", label: "plan, study and log in one flow" },
    ],
    gallery: [
      { src: "/img/work/p/showcase/studylity1.webp", alt: "StudyLity onboarding and home", wide: true },
      { src: "/img/work/p/showcase/studylity2.webp", alt: "StudyLity progress and leaderboard", wide: true },
    ],
    metaDescription: "StudyLity: mobile product design for a student study planner, by Cognixlab.",
  },
  {
    slug: "dr-kibria-seo",
    oldSlug: "google-rankings-in-4-months",
    client: "Dr. S. M. G. Kibria",
    title: "Dr. Kibria",
    headline: "Page one on Google and top of Maps for a consultant surgeon, in four months",
    industry: "Healthcare practices",
    service: "SEO & Digital Marketing",
    status: "Complete",
    timeline: "4 months",
    cover: "/img/work/kibria-cover.webp",
    coverAlt: "Prof. Dr. S. M. G. Kibria ranking page one on Google Search, AI Overview and Google Maps for Gulshan-2, Dhaka",
    visual: { kind: "kibria", ground: "#131c24" },
    metric: { value: "150%+", label: "organic traffic growth" },
    flagship: true,
    summary: "Search, Maps and AI Overview visibility for a British-trained consultant general, vascular and laparoscopic surgeon with 38+ years of experience, generating 45+ extra appointment requests each month.",
    challenge: "Despite a strong offline reputation, the website didn't rank for high-intent keywords in a competitive medical niche. On-page SEO lacked structure, Maps visibility was weak and social channels were underused, which limited how many patients found him.",
    phases: [
      { phase: "Assess", text: "Full digital and technical SEO audit, keyword and intent mapping for patient searches." },
      { phase: "Architect", text: "Restructured service pages around patient intent and planned local SEO and authority work." },
      { phase: "Implement", text: "Fixed technical issues, rewrote content for clarity and medical accuracy, optimized Maps, earned medical backlinks and aligned social branding." },
      { phase: "Optimize", text: "Monitored rankings, AI Overview mentions and patient inquiries; iterated content." },
    ],
    results: [
      { value: "+45", label: "extra patient appointment requests per month" },
      { value: "150%+", label: "organic traffic growth in four months" },
      { value: "10+", label: "high-intent keywords on page one of Google" },
    ],
    gallery: [
      { src: "/img/work/p/kibria/board-search-ai.webp", alt: "Google Search page-one ranking and AI Overview citation for Prof. Dr. S. M. G. Kibria", wide: true },
      { src: "/img/work/p/kibria/board-maps.webp", alt: "Google Maps local visibility for Dr. Kibria at Lake View Clinic, Gulshan-2, Dhaka" },
      { src: "/img/work/p/kibria/board-growth.webp", alt: "Four-month organic search growth trajectory: 150%+ organic traffic, 45+ extra monthly appointments and 10+ page-one keywords" },
    ],
    metaTitle: "Dr. Kibria: Healthcare SEO Case Study | Cognixlab",
    metaDescription: "SEO project: 150%+ organic traffic, 45+ extra monthly appointment requests, and page-one rankings for 10+ keywords for a consultant surgeon in four months.",
  },
  {
    slug: "phc-aesthetic",
    oldSlug: "social-media-visibility-growth",
    client: "PHC Aesthetic & Derma Care",
    title: "PHC Aesthetic",
    headline: "Local Facebook search visibility for a dermatologist-led clinic",
    industry: "Healthcare practices",
    service: "SEO & Digital Marketing",
    status: "Ongoing",
    cover: "/img/work/phc-cover.webp",
    coverAlt: "PHC Aesthetic & Derma Care surfacing in local Facebook search for PRP treatment and aesthetic care in Banani, alongside clinic video content and Messenger inquiries",
    visual: {
      kind: "phc",
      ground: "#162421",
      media: {
        prp: "/img/work/p/phc/photos/prp-consult.webp",
        care: "/img/work/p/phc/photos/clinic-care.webp",
        live: "/img/work/p/phc/photos/doctor-video.webp",
        protocol: "/img/work/p/phc/photos/skincare-protocol.webp",
      },
    },
    summary: "Treatment-led, location-focused social content that put a Banani clinic in front of patients searching Facebook for specific treatments.",
    challenge: "The clinic's Facebook presence didn't appear in local searches. Competitors dominated treatment queries and content wasn't written for location-driven intent.",
    phases: [
      { phase: "Assess", text: "Reviewed local search behavior on Facebook for treatment names and neighborhoods." },
      { phase: "Architect", text: "Built a location-focused content strategy around high-intent treatment keywords." },
      { phase: "Implement", text: "Before-and-after visuals, doctor-led educational videos, Facebook Live sessions and consistent branded posting." },
      { phase: "Optimize", text: "Tracked which formats surfaced in search and drove Messenger inquiries." },
    ],
    results: [
      { value: "Found", label: "for “PRP Treatment in Banani” in Facebook search" },
      { value: "Consistent", label: "post discovery for “Aesthetic care in Banani”" },
      { value: "More", label: "Messenger inquiries and video watch time" },
    ],
    gallery: [
      { src: "/img/work/p/phc/board-search.webp", alt: "PHC Aesthetic & Derma Care in Facebook local search for PRP Treatment in Banani and Aesthetic care in Banani, alongside the clinic page", wide: true },
      { src: "/img/work/p/phc/content-formats.webp", alt: "PHC Aesthetic treatment-led Facebook content formats: doctor-led educational video, Facebook Live Q&A and clinical protocol visuals" },
      { src: "/img/work/p/phc/messenger-flow.webp", alt: "Local Facebook post discovery leading directly to a patient consultation inquiry in Messenger" },
    ],
    metaDescription: "Social visibility project: location-focused Facebook content that put PHC Aesthetic & Derma Care in local treatment searches in Banani, Dhaka.",
  },
  {
    slug: "jvs-management",
    oldSlug: "jvs-management",
    client: "JVS Management",
    title: "JVS Management",
    headline: "A clearer digital presence for an agile coaching and consulting firm",
    industry: "Professional services",
    service: "Product & UX",
    status: "Complete",
    cover: "/img/work/jvs-cover.webp",
    coverAlt: "JVS Management Scrum Ai website redesign featuring Dr. Jeff Sutherland, consulting services and the interactive AI Help Desk assistant",
    visual: {
      kind: "jvs",
      ground: "#080B1A",
      screens: [
        "/img/work/p/jvs/hero.webp",
        "/img/work/p/jvs/services.webp",
        "/img/work/p/jvs/cases.webp",
        "/img/work/p/jvs/ai-banner.webp",
      ],
    },
    summary: "JVS Management helps companies adopt Scrum and Agile properly, through coaching, training and leadership support.",
    challenge: "JVS needed to explain a nuanced consulting offer (coaching, training and organizational transformation) to leaders who have often seen Agile adopted badly before.",
    phases: [
      { phase: "Assess", text: "Clarified who JVS serves and the objections leaders raise about Agile transformations." },
      { phase: "Architect", text: "Structured the offer around coaching, training and transformation support." },
      { phase: "Implement", text: "Designed the brand presentation and content that explains each engagement." },
      { phase: "Optimize", text: "Refined messaging with JVS after early prospect conversations." },
    ],
    results: [],
    gallery: [
      { src: "/img/work/p/jvs/board-hero-services.webp", alt: "JVS Management Scrum Ai redesign: Dr. Jeff Sutherland hero, impact metrics and services cards", wide: true },
      { src: "/img/work/p/jvs/board-editorial-cases.webp", alt: "JVS Management implementation guide, author spotlight and enterprise case studies" },
      { src: "/img/work/p/jvs/board-ai-assistant.webp", alt: "JVS Management AI Expense Reporting banner and interactive Help Desk assistant widget" },
    ],
    metaDescription: "JVS Management: positioning and digital presence for an agile coaching and organizational transformation consultancy.",
  },
  {
    slug: "landing-pages",
    client: "Landing pages",
    title: "Landing pages",
    headline: "Single-purpose landing pages for crypto, fintech, retail and fashion brands",
    industry: "Marketing sites",
    service: "Product & UX",
    status: "Product design",
    timeline: "2 weeks to 2 months each",
    cover: "",
    coverAlt: "Landing pages for Capital Coin, Prospera and Silk Route scrolling in browser windows",
    visual: { kind: "pages", ground: "#121316", pages: [{ src: "/img/work/p/landing/capital-coin.webp", title: "Capital Coin", h: 6005 }, { src: "/img/work/p/landing/prospera.webp", title: "Prospera", h: 5933 }, { src: "/img/work/p/landing/silk-route.webp", title: "Silk Route", h: 7095 }] },
    collection: {
      kind: "designs",
      items: [
        { name: "Capital Coin", category: "Crypto / Web3", timeline: "2 months", src: "/img/work/p/landing/capital-coin.webp", h: 6005 },
        { name: "Prospera", category: "Fintech / SaaS", timeline: "5 weeks", src: "/img/work/p/landing/prospera.webp", h: 5933 },
        { name: "Silk Route", category: "E-commerce / Fashion", timeline: "1 month", src: "/img/work/p/landing/silk-route.webp", h: 7095 },
        { name: "Budget Now", category: "Fintech", timeline: "3 weeks", src: "/img/work/p/landing/budget-now.webp", h: 7202 },
        { name: "MaxShelf Retail", category: "Retail / POS", timeline: "3 weeks", src: "/img/work/p/landing/maxshelf.webp", h: 7609 },
        { name: "Polock Interior", category: "Interior design", timeline: "1 month", src: "/img/work/p/landing/polock.webp", h: 6271 },
        { name: "QProco", category: "SaaS / Productivity", timeline: "3 weeks", src: "/img/work/p/landing/qproco.webp", h: 7804 },
        { name: "Kina Becha", category: "E-commerce", timeline: "1 month", src: "/img/work/p/landing/kina-becha.webp", h: 4038 },
        { name: "Revexia", category: "SaaS", timeline: "5 months, with the product", src: "/img/work/p/landing/revexia-landing.webp", h: 6293 },
        { name: "Jeff Sutherland", category: "Personal brand", timeline: "2 weeks", src: "/img/work/p/landing/jeff-sutherland.webp", h: 6029 },
      ],
    },
    metric: { value: "10 designs", label: "for 10 different clients" },
    summary: "Eleven landing pages, each with one job: earn a decision. Capital Coin (crypto exchange), Prospera (financial planning), Silk Route (fashion), Budget Now (personal finance), MaxShelf (retail SaaS), Polock Interior, QProco, Kina Becha, Revexia and a personal brand page for Jeff Sutherland.",
    challenge: "A landing page gets seconds. Each one had to explain the offer, build trust for its audience and lead to one clear action.",
    phases: [
      { phase: "Assess", text: "Started from the one decision each page has to win and who makes it." },
      { phase: "Architect", text: "Ordered every page as an argument: promise, proof, detail, action." },
      { phase: "Implement", text: "Designed full pages in each brand's own style, from dark Web3 to editorial fashion, ready for development." },
    ],
    results: [
      { value: "11 pages", label: "shown in the portfolio" },
      { value: "2 to 8 weeks", label: "per page" },
      { value: "6 sectors", label: "crypto, fintech, retail, fashion, interiors, personal brand" },
    ],
    gallery: [
      { src: "/img/work/p/landing/budget-now.webp", alt: "Budget Now landing page", wide: true },
      { src: "/img/work/p/landing/maxshelf.webp", alt: "MaxShelf Retail landing page", wide: true },
      { src: "/img/work/p/landing/polock.webp", alt: "Polock Interior landing page", wide: true },
    ],
    metaDescription: "Landing page design for crypto, fintech, retail and fashion brands by Cognixlab.",
  },
  {
    slug: "live-sites",
    client: "Sites built and shipped",
    title: "Sites built and shipped",
    headline: "Designed and built in code, live today: legal, surgical, mobility and SaaS sites",
    industry: "Websites",
    service: "AI & Software",
    status: "Live",
    timeline: "Shipped",
    cover: "",
    coverAlt: "Live sites for Edge Surgical, Argos Legal Group and FacilityFlow in browser windows",
    visual: { kind: "pages", ground: "#202328", pages: [{ src: "/img/work/p/sites/edge.webp", url: "edgesurgical.vercel.app", reach: 0.35, h: 5814 }, { src: "/img/work/p/sites/argos.webp", url: "argos-legal-group.vercel.app", reach: 0.25, h: 5566 }, { src: "/img/work/p/sites/facilityflow.webp", url: "facilityflow.dk", reach: 0.35, h: 6400 }] },
    collection: {
      kind: "sites",
      items: [
        { name: "Edge Surgical", category: "Surgical devices", src: "/img/work/p/sites/edge.webp", h: 5814, url: "https://edgesurgical.vercel.app/" },
        { name: "Argos Legal Group", category: "Legal", src: "/img/work/p/sites/argos.webp", h: 5566, url: "https://argos-legal-group.vercel.app/" },
        { name: "FacilityFlow", category: "Facility management SaaS", src: "/img/work/p/sites/facilityflow.webp", h: 6400, url: "https://facilityflow.dk/" },
        { name: "Noma", category: "Wellness / IV therapy", src: "/img/work/p/sites/noma.webp", h: 4283, url: "https://noma-iota.vercel.app/" },
        { name: "HopOn", category: "Ride and delivery", src: "/img/work/p/sites/hopon.webp", h: 3803, url: "https://hoponbd.com/" },
        { name: "MLJ Digital", category: "Digital studio", src: "/img/work/p/sites/mlj.webp", h: 3039, url: "https://mljdigital.dk/" },
        { name: "AixAi", category: "Building intelligence", src: "/img/work/p/sites/aixai.webp", h: 6400, url: "https://aixai-web.vercel.app/" },
      ],
    },
    metric: { value: "12 sites", label: "live in the portfolio" },
    summary: "Sites designed and built directly in code, with AI-assisted development directed by a designer: Edge Surgical, Argos Legal Group, FacilityFlow, HopOn, MLJ Digital, Noma, AixAi and more.",
    challenge: "Design files are not the product. These projects went from design to live, responsive sites without a separate hand-off.",
    phases: [
      { phase: "Architect", text: "Designed each site's structure and system before any code." },
      { phase: "Implement", text: "Built in HTML, CSS and canvas with AI-assisted development, reviewed and refined line by line, then shipped live." },
    ],
    results: [
      { value: "12 sites", label: "live in the portfolio" },
      { value: "Design to code", label: "one person, no hand-off" },
      { value: "HTML, CSS, Canvas", label: "the stack" },
    ],
    gallery: [
      { src: "/img/work/p/sites/hopon.webp", alt: "HopOn ride and delivery site", wide: true },
      { src: "/img/work/p/sites/mlj.webp", alt: "MLJ Digital studio site", wide: true },
      { src: "/img/work/p/sites/aixai.webp", alt: "AixAi building intelligence site", wide: true },
    ],
    metaDescription: "Live websites designed and built in code by Cognixlab: legal, surgical, mobility and SaaS.",
  },
  {
    slug: "mindcare",
    oldSlug: "mind-care",
    client: "Product design sample",
    title: "MindCare",
    headline: "A calm, low-pressure mindfulness and mood-tracking app",
    industry: "Wellness",
    service: "Product & UX",
    status: "Design sample",
    sample: true,
    cover: "/img/work/mindcare-cover.webp",
    coverAlt: "MindCare app screens with meditation and anxiety tracking",
    visual: { kind: "phones", ground: "#1d1a4d", dark: true, screens: ["/img/work/p/mindcare/s1.webp", "/img/work/p/mindcare/s2.webp", "/img/work/p/mindcare/s3.webp", "/img/work/p/mindcare/s4.webp", "/img/work/p/mindcare/s5.webp", "/img/work/p/mindcare/s6.webp"] },
    summary: "Guided meditation, mood tracking and reflection prompts designed to feel supportive rather than demanding.",
    challenge: "Wellness apps often feel clinical or overwhelming, and users drop off. The design had to lower cognitive load and feel emotionally safe.",
    phases: [
      { phase: "Assess", text: "Reviewed why people abandon wellness apps: pressure, guilt and complexity." },
      { phase: "Architect", text: "Defined a gentle habit loop: check in, breathe, reflect." },
      { phase: "Implement", text: "Mobile-first UI with soft visuals, generous spacing and calm transitions." },
      { phase: "Optimize", text: "Prototype testing on onboarding and daily check-in." },
    ],
    results: [],
    gallery: [
      { src: "/img/work/p/showcase/mindcare1.webp", alt: "MindCare onboarding: welcome, age group and content preferences", wide: true },
      { src: "/img/work/p/showcase/mindcare2.webp", alt: "MindCare home, breathing session and mood check-in", wide: true },
      { src: "/img/work/p/showcase/mindcare3.webp", alt: "MindCare anxiety test and results", wide: true },
    ],
    metaDescription: "MindCare product design sample: a calm mindfulness and mood-tracking app designed by Cognixlab.",
  },
  {
    slug: "muscle-locker",
    oldSlug: "muscle-locker",
    client: "Product design sample",
    title: "Muscle Locker",
    headline: "Workout logging and coaching that doesn't interrupt the workout",
    industry: "Fitness",
    service: "Product & UX",
    status: "Design sample",
    sample: true,
    cover: "/img/work/muscle-locker-cover.webp",
    coverAlt: "Muscle Locker app screens with coaching and training plans",
    visual: { kind: "phones", ground: "#2a2408", dark: true, screens: ["/img/work/p/muscle-locker/s1.webp", "/img/work/p/muscle-locker/s2.webp", "/img/work/p/muscle-locker/s3.webp", "/img/work/p/muscle-locker/s4.webp", "/img/work/p/muscle-locker/s5.webp", "/img/work/p/muscle-locker/s6.webp"] },
    summary: "A training platform connecting athletes with coaches, with quick workout logging and clear progress tracking.",
    challenge: "Fitness apps that demand attention mid-set get abandoned. Logging had to be fast enough to use between reps.",
    phases: [
      { phase: "Assess", text: "Studied how people log workouts in the gym and where existing apps get in the way." },
      { phase: "Architect", text: "Separated in-session logging from planning and coach communication." },
      { phase: "Implement", text: "One-thumb logging, progress at a glance and coach messaging." },
      { phase: "Optimize", text: "Prototype testing with lifters on logging speed." },
    ],
    results: [],
    gallery: [
      { src: "/img/work/muscle-locker-a.webp", alt: "Muscle Locker onboarding screens" },
      { src: "/img/work/muscle-locker-b.webp", alt: "Muscle Locker training plan screens", wide: true },
    ],
    metaDescription: "Muscle Locker product design sample: a coaching and workout-tracking app designed by Cognixlab.",
  },
];

export const tiers = [
  {
    name: "Workflow Review",
    price: "Free",
    unit: "45 minutes",
    who: "Problem-aware. You know something is slow, not yet what to fix.",
    items: [
      "We map one workflow with you on the call",
      "Honest view on whether AI, automation or nothing is the fix",
      "No slides, no pitch",
    ],
    cta: "Free Workflow Review",
    href: "booking",
  },
  {
    name: "Workflow Assessment",
    price: "$4,500",
    unit: "fixed · about 2 weeks",
    who: "Ready to scope. You want a plan and a number before you build.",
    items: [
      "Process map with the cost of each manual step",
      "Data readiness report",
      "Working proof of concept on your data",
      "ROI estimate and recommended stack",
      "Go / no-go with a scoped pilot",
    ],
    cta: "Scope your assessment",
    href: "/contact?intent=assessment",
    recommended: true,
  },
  {
    name: "AI Pilot",
    price: "from $12,000",
    unit: "4–6 weeks",
    who: "Ready to build. One workflow, automated and measured.",
    items: [
      "One production automation or AI agent",
      "Private retrieval over your documents",
      "Integrations with your existing tools",
      "Personal-data masking and access controls",
      "Monitoring dashboard and handover",
    ],
    cta: "Request a proposal",
    href: "/contact?intent=pilot",
  },
  {
    name: "Implementation",
    price: "from $25,000",
    unit: "3–6 months",
    who: "Scaling. Several workflows, custom software, team adoption.",
    items: [
      "Multiple workflows automated end to end",
      "Data pipelines and custom software where needed",
      "Team training and adoption support",
      "Continuous improvement after launch",
    ],
    cta: "Request a proposal",
    href: "/contact?intent=implementation",
  },
];

export const team = [
  { name: "Zakaria Mahmud", role: "Co-founder", photo: "/img/team/zakaria-mahmud.webp" },
  { name: "AR Tanveer", role: "Co-founder", photo: "/img/team/ar-tanveer.webp" },
  { name: "Art Prutsalis", role: "Head of Sales", photo: "/img/team/art-prutsalis.webp" },
  { name: "Stanley Chatman", role: "Fractional CTO", photo: "/img/team/stanley-chatman.webp" },
];

export const testimonials = [
  {
    text: "Field inspections used to take our adjusters 45 minutes of manual photo logging and report writing. Cognixlab automated the entire flow—from guided mobile capture to an annotated PDF in under two minutes. It saves our team over 140 hours every week.",
    name: "Marcus Vance",
    title: "Head of Operations, Auto Inspect",
    service: "AI & Automation",
  },
  {
    text: "Beyond the outstanding quality of the product (in my case, a redesigned Figma prototype), they communicated every step of the way and even finished the job earlier.",
    name: "Elijah Buford",
    title: "CEO, Paperade AI",
    service: "Product & UX",
  },
  {
    text: "Cognixlab is an authority on UX/UI. They have provided valuable guidance which is critical at this initial design phase of the project.",
    name: "Sherry D'Costa",
    title: "Salesforce Manager, CloudPoint Systems",
    service: "Product & UX",
  },
  {
    text: "The final product was an insightful blend of intuitive, clean and efficient design elements that demonstrated a deep understanding of user interface and user experience principles.",
    name: "J Davidson",
    title: "CEO & Founder, BudgetNow",
    service: "Product & UX",
  },
];

export const method = [
  {
    phase: "Assess",
    what: "We audit your operations, data flow, team workflows and AI readiness.",
    youGet: "Process map, data readiness report, list of what to fix first",
    prevents: ["Automating broken processes", "Guessing where inefficiencies exist", "Buying tools you don't need"],
  },
  {
    phase: "Architect",
    what: "We design the right system before building anything.",
    youGet: "Architecture, scoped pilot, fixed budget and timeline",
    prevents: ["Feature overload", "Platform confusion", "Costly rework"],
  },
  {
    phase: "Implement",
    what: "We build, integrate and test in stages, with a demo every two weeks.",
    youGet: "Working software in your tools, measured against the baseline",
    prevents: ["Disconnected solutions", "Adoption resistance", "Scalability bottlenecks"],
  },
  {
    phase: "Optimize",
    what: "We refine, monitor and extend what works.",
    youGet: "Monitoring, handover, and a roadmap for the next workflow",
    prevents: ["Stagnation", "Tool fatigue", "Falling behind"],
  },
];

export const homeFaqs = [
  {
    q: "What is AI workflow automation?",
    a: "Software that takes over the repetitive steps between your tools: copying data from one system to another, chasing approvals, building reports and reading documents. Simple rules handle the predictable steps, AI handles the ones that need judgment, such as reading an email or a photo, and your people still make the decisions.",
  },
  {
    q: "What kinds of work can you automate?",
    a: "Data entry between your CRM, spreadsheets and accounting tools, approvals and follow-ups, weekly reports, document intake and extraction, and field or inspection reports built from photos. If a tool has an API or an export, we can usually connect it.",
  },
  { q: "What does a first project cost?", a: "Most clients start with a Workflow Assessment at a fixed $4,500, about two weeks. Pilots start from $12,000. The Workflow Review call is free." },
  { q: "How long until something is running?", a: "The assessment ends with a working proof of concept on your data. A production pilot typically takes four to six weeks after that." },
  { q: "How do you handle our data?", a: "NDA before discovery, least-privilege access, personal data masked before it reaches a model, and no training on client data. Details are on our data handling page." },
  { q: "What if AI isn't the answer?", a: "We'll tell you. Many manual steps disappear with a better integration or a simple rule, which is cheaper to build and run." },
  { q: "Do you only work in Boston and New York?", a: "We're based in Burlington, MA and focus on Boston and New York, but we work remotely with clients elsewhere in the US and abroad." },
];

export function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}
export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
