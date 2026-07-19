"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DishCard } from "@/components/dish-card";
import { categories, menu } from "@/data/menu";
import { useCart } from "@/context/cart-context";

function formatRM(amount: number) {
  return `RM ${amount.toFixed(2)}`;
}

export function MenuClient() {
  const { itemCount, total, openCart } = useCart();

  return (
    <>
      <Tabs defaultValue={categories[0]} className="mt-10">
        <TabsList className="mx-auto flex h-auto w-full max-w-full flex-wrap justify-center gap-1 bg-transparent p-0">
          {categories.map((category) => (
            <TabsTrigger
              key={category}
              value={category}
              className="rounded-full border border-border bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-espresso/70 data-active:border-jade data-active:bg-jade data-active:text-cream data-active:shadow-none"
            >
              {category.toUpperCase()}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((category) => (
          <TabsContent key={category} value={category} className="mt-8">
            <div className="grid gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
              {menu
                .filter((item) => item.category === category)
                .map((item) => (
                  <DishCard key={item.id} item={item} />
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {itemCount > 0 && (
        <button
          onClick={openCart}
          className="fixed inset-x-4 bottom-4 z-30 flex items-center justify-between rounded-full bg-jade px-5 py-3 text-sm font-medium text-cream shadow-lg sm:hidden"
        >
          <span>
            View Order ({itemCount} item{itemCount > 1 ? "s" : ""})
          </span>
          <span>{formatRM(total)}</span>
        </button>
      )}

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Illustrative menu — swap for the real CEKI menu in{" "}
        <code className="rounded bg-muted px-1 py-0.5">data/menu.ts</code>.
      </p>
    </>
  );
}
