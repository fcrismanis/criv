import type { Metadata } from "next";

import { segments } from "@/config/segments";
import { SegmentLanding } from "@/components/segments/segment-landing";

const segment = segments.contabilidade;

export const metadata: Metadata = {
  title: segment.title,
  description: segment.metaDescription,
};

export default function ContabilidadePage() {
  return <SegmentLanding segment={segment} />;
}
