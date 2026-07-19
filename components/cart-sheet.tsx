"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/cart-context";

function formatRM(amount: number) {
  return `RM ${amount.toFixed(2)}`;
}

export function CartSheet() {
  const {
    isOpen,
    closeCart,
    items,
    updateQuantity,
    removeItem,
    subtotal,
    serviceCharge,
    total,
  } = useCart();

  return (
    <Sheet
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) closeCart();
      }}
    >
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader className="border-b border-border/60">
          <SheetTitle>Your Order</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag className="size-10 text-muted-foreground" />
            <p className="font-heading text-lg">Your order is empty</p>
            <p className="text-sm text-muted-foreground">
              Browse the menu to add some traditional Nyonya favourites.
            </p>
            <Button
              className="mt-2 bg-jade text-cream hover:bg-jade-dark"
              nativeButton={false}
              render={<Link href="/menu" onClick={closeCart} />}
            >
              Browse Menu
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4">
              <ul className="flex flex-col gap-4 py-2">
                {items.map((line) => (
                  <li key={line.id} className="flex gap-3">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                      <Image
                        src={line.image}
                        alt={line.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium leading-snug">
                          {line.name}
                        </p>
                        <button
                          onClick={() => removeItem(line.id)}
                          aria-label={`Remove ${line.name}`}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {formatRM(line.price)}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(line.id, line.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="flex size-6 items-center justify-center rounded-md border border-border hover:bg-muted"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="w-5 text-center text-sm">
                          {line.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(line.id, line.quantity + 1)}
                          aria-label="Increase quantity"
                          className="flex size-6 items-center justify-center rounded-md border border-border hover:bg-muted"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <SheetFooter className="border-t border-border/60">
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
                <div className="flex justify-between font-heading text-base font-medium">
                  <span>Total</span>
                  <span>{formatRM(total)}</span>
                </div>
              </div>
              <Button
                className="w-full bg-coral text-white hover:bg-coral/90"
                nativeButton={false}
                render={<Link href="/checkout" onClick={closeCart} />}
              >
                Proceed to Checkout
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
