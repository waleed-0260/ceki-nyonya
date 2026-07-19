"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/our-story", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/events", label: "Events" },
];

export function Navbar() {
  const pathname = usePathname();
  const { itemCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-cream/95 backdrop-blur supports-backdrop-filter:bg-cream/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-heading text-lg font-medium tracking-[0.15em] text-jade sm:text-xl"
        >
          CEKI NYONYA RESTAURANT
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "border-b-2 border-transparent pb-1 text-sm font-medium text-espresso/80 transition-colors hover:text-jade",
                  active && "border-gold text-jade"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            className="hidden bg-jade text-cream hover:bg-jade-dark sm:inline-flex"
            nativeButton={false}
            render={<Link href="/reserve" />}
          >
            Reserve Now
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={`Open cart, ${itemCount} items`}
            onClick={openCart}
            className="relative border-border"
          >
            <ShoppingBag className="size-4.5" />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-coral text-[11px] font-semibold text-white">
                {itemCount}
              </span>
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="flex flex-col gap-1 border-t border-border/60 bg-cream px-4 py-3 lg:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium text-espresso/80 hover:bg-secondary hover:text-jade",
                pathname === link.href && "bg-secondary text-jade"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button
            className="mt-2 bg-jade text-cream hover:bg-jade-dark"
            nativeButton={false}
            render={<Link href="/reserve" onClick={() => setMobileOpen(false)} />}
          >
            Reserve Now
          </Button>
        </nav>
      )}
    </header>
  );
}
