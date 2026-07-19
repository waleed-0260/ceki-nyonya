import type { Metadata } from "next";
import { MapPin, Phone, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ReservationForm } from "@/components/reservation-form";
import { restaurant } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Reserve a Table — CEKI Nyonya Restaurant",
  description:
    "Request a table at CEKI Nyonya Restaurant in George Town, Penang.",
};

export default function ReservePage() {
  return (
    <div className="bg-cream px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold">
            RESERVE NOW
          </p>
          <h1 className="mt-2 font-heading text-4xl text-espresso">
            Request a Table
          </h1>
          <p className="mt-2 text-espresso/70">
            Tell us a little about your visit and our team will confirm
            shortly.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[2fr_1fr]">
          <ReservationForm />

          <Card className="h-fit bg-white">
            <CardContent className="flex flex-col gap-4">
              <h2 className="font-heading text-lg">Visit Us</h2>
              <div className="flex gap-2 text-sm">
                <MapPin className="mt-0.5 size-4 shrink-0 text-jade" />
                <span className="text-espresso/80">{restaurant.address}</span>
              </div>
              <div className="flex gap-2 text-sm">
                <Phone className="mt-0.5 size-4 shrink-0 text-jade" />
                <a
                  href={`tel:${restaurant.phone}`}
                  className="text-espresso/80 hover:text-jade"
                >
                  {restaurant.phone}
                </a>
              </div>
              <div className="flex gap-2 text-sm">
                <Clock className="mt-0.5 size-4 shrink-0 text-jade" />
                <span className="text-espresso/80">{restaurant.hours}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
