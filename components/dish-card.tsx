"use client";

import Image from "next/image";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import type { MenuItem } from "@/data/menu";

function formatRM(amount: number) {
  return `RM ${amount.toFixed(0)}`;
}

export function DishCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    addItem(item, quantity);
    toast.success("Added to your order", {
      description: `${quantity} × ${item.name}`,
    });
    setQuantity(1);
  };

  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-4/3 w-full bg-muted">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
        {item.badge && (
          <Badge className="absolute top-3 left-3 bg-coral text-white">
            {item.badge}
          </Badge>
        )}
      </div>
      <CardContent className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-base font-medium leading-snug">
            {item.name}
          </h3>
          <span className="shrink-0 font-heading text-base font-medium text-jade">
            {formatRM(item.price)}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{item.description}</p>

        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="flex size-7 items-center justify-center rounded-md border border-border hover:bg-muted"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="w-5 text-center text-sm">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="flex size-7 items-center justify-center rounded-md border border-border hover:bg-muted"
            >
              <Plus className="size-3.5" />
            </button>
          </div>
          <Button
            onClick={handleAdd}
            size="sm"
            className="bg-jade text-cream hover:bg-jade-dark"
          >
            Add to Order
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
