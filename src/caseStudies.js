import { Truck, Sprout, HeartPulse } from "lucide-react";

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
    id: "example-logistics",
    draft: true,
    icon: Truck,
    client: "EXAMPLE: A Harare logistics company",
    industry: "Logistics & Transport",
    services: ["Fleet & Smart Technology", "Digital Transformation"],
    title: "EXAMPLE: Replace with the real outcome headline",
    challenge:
      "Placeholder. Describe the problem the client had in one to three sentences: what was slow, costly, risky or manual.",
    approach: [
      "Placeholder: first thing Calvelo did",
      "Placeholder: second thing Calvelo did",
      "Placeholder: how it was rolled out",
    ],
    results: [
      { value: "[X]%", label: "placeholder result" },
      { value: "[X]", label: "placeholder result" },
      { value: "[X] wks", label: "placeholder result" },
    ],
  },
  {
    id: "example-agriculture",
    draft: true,
    icon: Sprout,
    client: "EXAMPLE: An agricultural producer in Mashonaland",
    industry: "Agriculture",
    services: ["Business Development & Consulting"],
    title: "EXAMPLE: Replace with the real outcome headline",
    challenge: "Placeholder. Describe the problem the client had in one to three sentences.",
    approach: ["Placeholder: what Calvelo did", "Placeholder: what Calvelo delivered"],
    results: [
      { value: "[X]", label: "placeholder result" },
      { value: "[X]%", label: "placeholder result" },
    ],
  },
  {
    id: "example-healthcare",
    draft: true,
    icon: HeartPulse,
    client: "EXAMPLE: A private healthcare provider",
    industry: "Healthcare",
    services: ["Cyber Security", "Technology Solutions"],
    title: "EXAMPLE: Replace with the real outcome headline",
    challenge: "Placeholder. Describe the problem the client had in one to three sentences.",
    approach: ["Placeholder: what Calvelo did", "Placeholder: what Calvelo delivered"],
    results: [
      { value: "[X]", label: "placeholder result" },
      { value: "[X]%", label: "placeholder result" },
    ],
    quote: "Placeholder quote. Only use words the client actually said and agreed to share.",
    quoteBy: "EXAMPLE: Operations Manager",
  },
];

export const VISIBLE_CASE_STUDIES = CASE_STUDIES.filter((c) => !c.draft || import.meta.env.DEV);

export const HAS_CASE_STUDIES = VISIBLE_CASE_STUDIES.length > 0;
