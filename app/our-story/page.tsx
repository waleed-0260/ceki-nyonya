import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { UtensilsCrossed, MapPin, BookHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { images } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Our Story — CEKI Nyonya Restaurant",
  description:
    "The story behind CEKI Nyonya Restaurant — traditional Peranakan heritage, home-style recipes, and George Town roots.",
};

const amenities = [
  { icon: UtensilsCrossed, label: "Dine-In" },
  { icon: BookHeart, label: "Traditional Recipes" },
  { icon: MapPin, label: "George Town Heritage Area" },
];

export default function OurStoryPage() {
  return (
    <div className="bg-cream">
      {/* Hero band */}
      <section className="relative flex min-h-[50vh] items-center overflow-hidden">
        <Image
          src={images.shophouseStreet}
          alt="George Town heritage shophouse street"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-jade via-jade/60 to-jade/30" />
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center text-cream sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-medium sm:text-5xl">
            Our Story
          </h1>
          <p className="mt-3 text-lg text-cream/85">
            Traditional Nyonya heritage, cooked the home-style way.
          </p>
        </div>
      </section>

      {/* Story section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6 text-espresso/90">
          <p className="text-lg leading-relaxed">
            Nyonya cooking comes from the Peranakan communities of the
            Straits — descendants of early Chinese settlers who married into
            local Malay families and, over generations, blended both
            traditions into a cuisine all their own. It&apos;s a style built on
            patience: spice pastes pounded by hand, gravies simmered slowly,
            and recipes that rarely get written down because they&apos;re simply
            passed on.
          </p>
          <p className="text-lg leading-relaxed">
            At CEKI, we&apos;ve never tried to modernise that approach. Our
            kitchen cooks the way Nyonya households have always cooked —
            favouring familiar, comforting flavours over polished
            presentation. Many of the recipes on our menu have been handed
            down through generations, adjusted only by taste, never by trend.
          </p>
          <p className="text-lg leading-relaxed">
            You&apos;ll find us in the heart of George Town, Penang — a city
            where this style of cooking has been part of daily life for well
            over a century. We&apos;re proud to keep that tradition going, one
            home-style plate at a time.
          </p>
        </div>
      </section>

      {/* Heritage strip */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Card className="grid gap-0 overflow-hidden bg-white sm:grid-cols-2">
            <div className="relative min-h-64 w-full">
              <Image
                src={images.herbsSpices}
                alt="Fresh herbs and spices used in Nyonya cooking"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <CardContent className="flex flex-col justify-center gap-3 p-8">
              <p className="text-xs font-semibold tracking-[0.3em] text-gold">
                HERITAGE COOKING
              </p>
              <h2 className="font-heading text-2xl text-espresso">
                Hand-Pounded Spice Pastes, Slow-Cooked Gravies
              </h2>
              <p className="text-sm leading-relaxed text-espresso/80">
                Our curries and gravies start with a hand-pounded rempah of
                fresh chillies, galangal, and candlenut — the same base used
                in Peranakan kitchens for generations. Nothing is rushed;
                dishes like our Ayam Buah Keluak and Beef Rendang Tok
                simmer for hours to develop their depth.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Amenities row */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          {amenities.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 rounded-xl bg-white p-6 text-center ring-1 ring-foreground/10"
            >
              <Icon className="size-6 text-jade" />
              <span className="text-sm font-medium text-espresso">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-jade px-4 py-16 text-center text-cream sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl">
          Come Taste the Tradition for Yourself
        </h2>
        <Button
          size="lg"
          className="mt-6 bg-coral text-white hover:bg-coral/90"
          nativeButton={false}
          render={<Link href="/reserve" />}
        >
          Reserve a Table
        </Button>
      </section>
    </div>
  );
}
