"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckoutForm } from "@/components/checkout-form";
import { useCart } from "@/context/cart-context";
import type { CheckoutValues } from "@/lib/validations";

function formatRM(amount: number) {
  return `RM ${amount.toFixed(2)}`;
}

function generateOrderNumber() {
  return `CEKI-${Math.floor(100000 + Math.random() * 900000)}`;
}

export function CheckoutClient() {
  const { items, subtotal, serviceCharge, total, clearCart } = useCart();
  const [order, setOrder] = useState<{
    number: string;
    values: CheckoutValues;
  } | null>(null);

  const handleSuccess = (values: CheckoutValues) => {
    setOrder({ number: generateOrderNumber(), values });
    clearCart();
  };

  if (order) {
    return (
      <div className="mx-auto mt-10 max-w-2xl">
        <Card className="bg-white">
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <CheckCircle2 className="size-10 text-jade" />
            <h2 className="font-heading text-2xl text-espresso">
              Order Placed — {order.number}
            </h2>
            <p className="max-w-md text-espresso/70">
              We&apos;ll contact you shortly to confirm your{" "}
              {order.values.fulfillment.toLowerCase()} order.
            </p>
            <Button
              className="mt-4 bg-jade text-cream hover:bg-jade-dark"
              nativeButton={false}
              render={<Link href="/menu" />}
            >
              Back to Menu
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto mt-10 max-w-md text-center">
        <ShoppingBag className="mx-auto size-10 text-muted-foreground" />
        <p className="mt-4 font-heading text-xl text-espresso">
          Your order is empty
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Add some dishes from the menu before checking out.
        </p>
        <Button
          className="mt-6 bg-jade text-cream hover:bg-jade-dark"
          nativeButton={false}
          render={<Link href="/menu" />}
        >
          Browse Menu
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[2fr_1fr]">
      <CheckoutForm onSuccess={handleSuccess} />

      <Card className="h-fit bg-white lg:sticky lg:top-24">
        <CardContent className="flex flex-col gap-4">
          <h2 className="font-heading text-lg">Order Summary</h2>
          <ul className="flex flex-col gap-3">
            {items.map((line) => (
              <li key={line.id} className="flex gap-3">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-md bg-muted">
                  <Image
                    src={line.image}
                    alt={line.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 items-start justify-between text-sm">
                  <div>
                    <p className="font-medium">{line.name}</p>
                    <p className="text-muted-foreground">× {line.quantity}</p>
                  </div>
                  <span>{formatRM(line.price * line.quantity)}</span>
                </div>
              </li>
            ))}
          </ul>
          <Separator />
          <div className="flex flex-col gap-1.5 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatRM(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Service charge (6%)</span>
              <span>{formatRM(serviceCharge)}</span>
            </div>
            <Separator className="my-1" />
            <div className="flex justify-between font-heading text-base font-medium text-espresso">
              <span>Total</span>
              <span>{formatRM(total)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
