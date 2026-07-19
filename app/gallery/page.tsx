import type { Metadata } from "next";
import { Camera } from "lucide-react";
import { ComingSoon } from "@/components/coming-soon";
import { images } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Gallery — CEKI Nyonya Restaurant",
  description: "Our photo gallery is coming soon.",
};

export default function GalleryPage() {
  return (
    <ComingSoon
      icon={Camera}
      heading="Gallery coming soon"
      supportingLine="We're putting together a look at our dishes and dining room — check back soon."
      backHref="/"
      backLabel="Back to Home"
      backgroundImage={images.communalTable}
    />
  );
}
