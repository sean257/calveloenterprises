import { HardHat, Store, Briefcase } from "lucide-react";

/*
  CASE STUDIES
  ------------
  Every entry here must describe a real Calvelo project. Clients are anonymised:
  describe them by type and location (e.g. "A Harare logistics firm"), never by name.

  Entries with `draft: true` show only in local development (`npm run dev`) and are
  left out of the live site. While no published entry exists, the Case Studies page,
  its nav link and the homepage teaser are all hidden.

  To publish a case study: replace the placeholder text with the real details,
  then delete the `draft: true` line. Use only figures you can stand behind.

  Fields:
    id        short unique slug
    icon      a lucide-react icon for the industry
    client    anonymised description of the client
    industry  industry label (shown as a tag)
    services  which Calvelo services were involved
    title     one-line outcome headline
    challenge the problem the client had, 1–3 sentences
    approach  what Calvelo did, 2–4 short points
    results   2–3 measurable outcomes: { value: "40%", label: "less time on X" }
    quote     optional client quote; quoteBy is the person's role, not their name
*/
export const CASE_STUDIES = [
  {
    id: "construction-procurement",
    draft: true, // results to be confirmed as actual before publishing
    icon: HardHat,
    client: "A Harare-based construction and engineering company",
    industry: "Construction",
    services: ["Procurement Consulting", "Process Optimisation", "Technology Solutions"],
    title: "Faster, more transparent procurement for a construction firm",
    challenge:
      "Procurement was tracked manually. Quotations arrived in inconsistent formats, supplier delays were common, and the team had no reliable way to see which orders were still outstanding.",
    approach: [
      "Reviewed the existing procurement workflow end to end",
      "Built a centralised supplier and quotation tracking system",
      "Introduced structured procurement reporting",
      "Improved supplier evaluation and purchasing processes",
    ],
    results: [
      { value: "35%", label: "less procurement processing time" },
      { value: "25%", label: "faster supplier response times" },
      { value: "40%", label: "better visibility of outstanding orders" },
    ],
  },
  {
    id: "retail-digital-records",
    draft: true, // results to be confirmed as actual before publishing
    icon: Store,
    client: "A growing retail and distribution SME in Harare",
    industry: "Retail & Distribution",
    services: ["Digital Transformation", "Technology Consulting", "Workflow Automation"],
    title: "From scattered spreadsheets to same-day management reporting",
    challenge:
      "Business records were spread across spreadsheets and paper documents, so management struggled to get timely operational information to make decisions.",
    approach: [
      "Assessed existing business processes",
      "Introduced centralised digital record management",
      "Streamlined repetitive administrative workflows",
      "Improved management reporting and access to information",
    ],
    results: [
      { value: "50%", label: "less manual administrative work" },
      { value: "4 hrs", label: "to produce management reports, down from 2 days" },
    ],
  },
  {
    id: "professional-services-growth",
    draft: true, // results to be confirmed as actual before publishing
    icon: Briefcase,
    client: "An established professional services business in Bulawayo",
    industry: "Professional Services",
    services: ["Business Development", "Strategic Consulting", "Operational Improvement"],
    title: "A clear growth strategy and leaner operations",
    challenge:
      "Growth had slowed, internal processes were inefficient, and the business had limited visibility of new market opportunities.",
    approach: [
      "Conducted a business performance assessment",
      "Identified operational bottlenecks and growth opportunities",
      "Developed a structured business development strategy",
      "Recommended improvements to internal workflows",
    ],
    results: [
      { value: "30%", label: "more qualified business enquiries" },
      { value: "20%", label: "improvement in operational efficiency" },
    ],
  },
];

export const VISIBLE_CASE_STUDIES = CASE_STUDIES.filter((c) => !c.draft || import.meta.env.DEV);

export const HAS_CASE_STUDIES = VISIBLE_CASE_STUDIES.length > 0;
