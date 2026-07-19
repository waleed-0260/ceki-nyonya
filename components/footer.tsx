import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { restaurant } from "@/data/restaurant";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-jade text-cream">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-heading text-lg tracking-[0.1em]">
              CEKI NYONYA RESTAURANT
            </p>
            <p className="mt-3 text-sm text-cream/75">{restaurant.concept}</p>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              <span className="text-cream/85">{restaurant.address}</span>
            </div>
            <div className="flex gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" />
              <a href={`tel:${restaurant.phone}`} className="text-cream/85 hover:text-cream">
                {restaurant.phone}
              </a>
            </div>
            <div className="flex gap-2">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold" />
              <span className="text-cream/85">{restaurant.hours}</span>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <p className="font-heading text-sm tracking-[0.2em] text-gold">
              EXPLORE
            </p>
            <Link href="/menu" className="block text-cream/85 hover:text-cream">
              Menu
            </Link>
            <Link href="/our-story" className="block text-cream/85 hover:text-cream">
              Our Story
            </Link>
            <Link href="/reserve" className="block text-cream/85 hover:text-cream">
              Reserve a Table
            </Link>
          </div>

          <div className="space-y-2 text-sm">
            <p className="font-heading text-sm tracking-[0.2em] text-gold">
              COMING SOON
            </p>
            <Link href="/gallery" className="block text-cream/85 hover:text-cream">
              Gallery
            </Link>
            <Link href="/events" className="block text-cream/85 hover:text-cream">
              Events
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/15 pt-6 text-xs text-cream/60">
          © {new Date().getFullYear()} {restaurant.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
