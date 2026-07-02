import type { LucideIcon } from "lucide-react";

export type SegmentBeforeAfter = {
  label: string;
  before: string;
  after: string;
};

export type SegmentFaq = {
  question: string;
  answer: string;
};

export type SegmentRoiMetric = {
  label: string;
  value: string;
  hint: string;
};

export type SegmentAutomation = {
  title: string;
  description: string;
};

export type SegmentExample = {
  title: string;
  description: string;
};

export type SegmentCase = {
  name: string;
  detail: string;
  result: string;
  quote: string;
};

export type SegmentConfig = {
  slug: string;
  icon: LucideIcon;
  badge: string;
  title: string;
  metaDescription: string;

  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroCtaLabel: string;

  problemsHeading: string;
  problems: string[];

  automationsHeading: string;
  automations: SegmentAutomation[];

  flowsHeading: string;
  beforeAfter: SegmentBeforeAfter[];

  examplesHeading: string;
  examples: SegmentExample[];

  casesHeading: string;
  cases: SegmentCase[];

  benefitsHeading: string;
  benefits: string[];

  toolsHeading: string;
  tools: string[];

  roiHeading: string;
  roiDisclaimer: string;
  roi: SegmentRoiMetric[];

  faqHeading: string;
  faq: SegmentFaq[];

  ctaHeadline: string;
  ctaSubheadline: string;
  ctaButtonLabel: string;
};
