import type { Metadata } from "next";

import { segments } from "@/config/segments";
import { SegmentLanding } from "@/components/segments/segment-landing";

const segment = segments.restaurantes;

export const metadata: Metadata = {
  title: segment.title,
  description: segment.metaDescription,
};

export default function RestaurantesPage() {
  return <SegmentLanding segment={segment} />;
}
