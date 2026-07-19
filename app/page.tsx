import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { DishCard } from "@/components/dish-card";
import { restaurant, images, reviews } from "@/data/restaurant";
import { featuredItems } from "@/data/menu";
import { Quote } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[85vh] items-center overflow-hidden">
        <Image
          src={images.heroDining}
          alt="Warm, traditional Nyonya dining room"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-jade via-jade/70 to-jade/40" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-start gap-4 px-4 py-24 text-cream sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold">
            TRADITIONAL NYONYA CUISINE
          </span>
          <h1 className="font-heading text-4xl font-medium leading-tight sm:text-6xl">
            CEKI Nyonya Restaurant
          </h1>
          <p className="max-w-lg text-lg text-cream/90">
            Home-Style Peranakan Cooking — George Town, Penang
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="bg-coral text-white hover:bg-coral/90"
              nativeButton={false}
              render={<Link href="/menu" />}
            >
              Order Online
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-gold bg-transparent text-cream hover:bg-cream/10"
              nativeButton={false}
              render={<Link href="/reserve" />}
            >
              Reserve a Table
            </Button>
          </div>
        </div>
      </section>

      {/* Concept strip */}
      <section className="bg-cream px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold">
            OUR CONCEPT
          </p>
          <p className="mt-4 font-heading text-2xl leading-relaxed text-espresso sm:text-3xl">
            CEKI is a home-style Nyonya kitchen — traditional Peranakan
            recipes cooked the way they&apos;ve always been, served without fuss
            in the heart of George Town.
          </p>
        </div>
      </section>

      <Separator className="mx-auto max-w-xs bg-gold/40" />

      {/* Menu teaser */}
      <section className="bg-cream px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.3em] text-gold">
                FROM THE MENU
              </p>
              <h2 className="mt-2 font-heading text-3xl text-espresso">
                A Few Home-Style Favourites
              </h2>
            </div>
            <Link
              href="/menu"
              className="hidden text-sm font-medium text-jade underline underline-offset-4 hover:text-jade-dark sm:block"
            >
              View Full Menu
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredItems.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Button variant="outline" nativeButton={false} render={<Link href="/menu" />}>
              View Full Menu
            </Button>
          </div>
        </div>
      </section>

      {/* Our Story teaser */}
      <section className="bg-jade px-4 py-16 text-cream sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl">
            <Image
              src={images.communalTable}
              alt="Family-style Nyonya table setting"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-gold">
              OUR STORY
            </p>
            <h2 className="mt-2 font-heading text-3xl">
              Recipes Passed Down, Not Reinvented
            </h2>
            <p className="mt-4 max-w-lg text-cream/85">
              CEKI began as a way of keeping traditional Peranakan recipes
              alive — the kind of cooking passed from one generation to the
              next, rather than a menu built to impress. It&apos;s a simple
              promise: honest, home-style Nyonya food, served in George Town.
            </p>
            <Button
              className="mt-6 bg-cream text-jade hover:bg-cream/90"
              nativeButton={false}
              render={<Link href="/our-story" />}
            >
              Read Our Story
            </Button>
          </div>
        </div>
      </section>

      {/* Reservation CTA banner */}
      <section className="bg-coral px-4 py-16 text-center text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-heading text-3xl sm:text-4xl">
            Reserve Your Table for Authentic Nyonya Flavours
          </h2>
          <p className="mt-3 text-white/85">
            Whether it&apos;s a family gathering or a quiet dinner for two, we&apos;ll
            have a table ready.
          </p>
          <Button
            size="lg"
            className="mt-6 bg-jade text-cream hover:bg-jade-dark"
            nativeButton={false}
            render={<Link href="/reserve" />}
          >
            Reserve Now
          </Button>
        </div>
      </section>

      {/* Reviews highlight */}
      <section className="bg-cream px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold tracking-[0.3em] text-gold">
              WHAT GUESTS SAY
            </p>
            <h2 className="mt-2 font-heading text-3xl text-espresso">
              {restaurant.rating}★ from {restaurant.reviewCount} Reviews
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <Card key={review.author} className="bg-white">
                <CardContent className="flex flex-col gap-3">
                  <Quote className="size-6 text-gold" />
                  <p className="text-sm leading-relaxed text-espresso/90">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <p className="text-xs font-semibold tracking-wide text-jade">
                    {review.author} · {review.detail}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
