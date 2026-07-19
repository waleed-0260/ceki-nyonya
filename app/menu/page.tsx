import type { Metadata } from "next";
import { MenuClient } from "./menu-client";

export const metadata: Metadata = {
  title: "The Menu — CEKI Nyonya Restaurant",
  description:
    "Traditional Nyonya recipes, made the home-style way. Browse starters, kerabu, curries, mains, sides, and desserts.",
};

export default function MenuPage() {
  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold">
            THE MENU
          </p>
          <h1 className="mt-2 font-heading text-4xl text-espresso">
            Traditional Nyonya Recipes, Made the Home-Style Way
          </h1>
        </div>

        <MenuClient />
      </div>
    </div>
  );
}
