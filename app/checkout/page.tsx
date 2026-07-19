import type { Metadata } from "next";
import { CheckoutClient } from "./checkout-client";

export const metadata: Metadata = {
  title: "Checkout — CEKI Nyonya Restaurant",
  description: "Review your order and complete checkout.",
};

export default function CheckoutPage() {
  return (
    <div className="bg-cream px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold">
            CHECKOUT
          </p>
          <h1 className="mt-2 font-heading text-4xl text-espresso">
            Complete Your Order
          </h1>
        </div>

        <CheckoutClient />
      </div>
    </div>
  );
}
