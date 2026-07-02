import type { Metadata } from "next";

import { segments } from "@/config/segments";
import { SegmentLanding } from "@/components/segments/segment-landing";

const segment = segments.imobiliarias;

export const metadata: Metadata = {
  title: segment.title,
  description: segment.metaDescription,
};

export default function ImobiliariasPage() {
  return <SegmentLanding segment={segment} />;
}
