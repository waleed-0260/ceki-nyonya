import type { Metadata } from "next";
import { PartyPopper } from "lucide-react";
import { ComingSoon } from "@/components/coming-soon";
import { images, restaurant } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Events — CEKI Nyonya Restaurant",
  description: "Our events and group bookings page is coming soon.",
};

export default function EventsPage() {
  return (
    <ComingSoon
      icon={PartyPopper}
      heading="Events page coming soon"
      supportingLine={`In the meantime, group booking enquiries can be made by calling us at ${restaurant.phone}.`}
      backHref="/our-story"
      backLabel="Back to Our Story"
      backgroundImage={images.heroDining}
    />
  );
}
