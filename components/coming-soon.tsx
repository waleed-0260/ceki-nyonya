import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

type ComingSoonProps = {
  icon: LucideIcon;
  heading: string;
  supportingLine: string;
  backHref: string;
  backLabel: string;
  backgroundImage: string;
};

export function ComingSoon({
  icon: Icon,
  heading,
  supportingLine,
  backHref,
  backLabel,
  backgroundImage,
}: ComingSoonProps) {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-jade">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-jade/80 via-jade/90 to-jade" />
      <div className="relative flex flex-col items-center gap-4 px-6 text-center text-cream">
        <div className="flex size-16 items-center justify-center rounded-full bg-gold/20">
          <Icon className="size-8 text-gold" />
        </div>
        <h1 className="font-heading text-3xl font-medium sm:text-4xl">
          {heading}
        </h1>
        <p className="max-w-md text-cream/80">{supportingLine}</p>
        <Button
          className="mt-4 bg-coral text-white hover:bg-coral/90"
          nativeButton={false}
          render={<Link href={backHref} />}
        >
          {backLabel}
        </Button>
      </div>
    </section>
  );
}
